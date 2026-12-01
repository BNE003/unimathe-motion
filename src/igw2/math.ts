// GW-V2: Zahlen des Videos mit Prüfungen. Der Kasten für 3x − 1, die flachere Gerade, x² bei 3 mit δ = min(1, ε/7), der Sprung.
import {ok} from '../img/kitSet';

// Einstieg: eine glatte Kurve mit Stelle a = 2,5 und Wert L = 3
export const A0 = 2.5;
export const f0 = (x: number) => 3 + 0.8 * Math.sin(0.9 * (x - A0)) + 0.25 * (x - A0);
export const BOX0 = [
  [0.6, 0.45],
  [0.25, 0.2],
];
const worksF = (f: (x: number) => number, a: number, L: number, eps: number, d: number, dl = d) => {
  for (let i = 1; i <= 4000; i++) {
    const x1 = a + (d * i) / 4001;
    const x2 = a - (dl * i) / 4001;
    if (Math.abs(f(x1) - L) >= eps || Math.abs(f(x2) - L) >= eps) return false;
  }
  return true;
};
ok(BOX0.every(([e, d]) => worksF(f0, A0, 3, e, d)), 'Einstiegskasten: δ = 0,45 zu ε = 0,6 und δ = 0,2 zu ε = 0,25');
// Gerade 3x − 1 bei 2
export const lin3 = (x: number) => 3 * x - 1;
export const linF = (x: number) => 0.5 * x + 4;
ok(lin3(2) === 5 && linF(2) === 5, 'beide Geraden gehen durch (2, 5)');
ok(worksF(lin3, 2, 5, 0.3, 0.1) && !worksF(lin3, 2, 5, 0.3, 0.11), 'δ = 0,1 ist das größte zu ε = 0,3');
ok(worksF(linF, 2, 5, 0.3, 0.6) && !worksF(linF, 2, 5, 0.3, 0.61), 'flache Gerade: δ = 0,6');
ok(Math.abs(lin3(1.9) - 4.7) < 1e-12 && Math.abs(lin3(2.1) - 5.3) < 1e-12, '1,9 → 4,7 und 2,1 → 5,3');
// Parabel x² bei 3
export const sq = (x: number) => x * x;
export const D7 = 1 / 7;
export const DR = Math.sqrt(10) - 3;
export const DL = 3 - Math.sqrt(8);
ok(worksF(sq, 3, 9, 1, D7) && Math.abs(DR - 0.162) < 0.0005 && Math.abs(DL - 0.172) < 0.0005, 'δ = 1/7 funktioniert, exakte Wände 0,162 und 0,172');
ok(worksF(sq, 3, 9, 1, DR - 1e-9, DL - 1e-9) && !worksF(sq, 3, 9, 1, DR + 0.002), 'exakte Wände sind die Grenze');
ok([2.01, 3.5, 3.99].every((x) => x + 3 < 7), 'x + 3 < 7 für 2 < x < 4');
// Sprung |x|/x
export const sg = (x: number) => (x > 0 ? 1 : x < 0 ? -1 : NaN);
ok([1, 0, -1, 0.5].every((L) => [0.5, 0.1, 0.001].every((d) => !worksF(sg, 0, L, 0.5, d))), 'kein L gewinnt gegen ε = 0,5');
