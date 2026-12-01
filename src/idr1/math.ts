// DR-V1: Zahlen des Videos mit Prüfungen. Tangente an x³ bei 1 schneidet bei −2, Sekanten an x² bei 1, |x| bei 0.
import {ok} from '../img/kitSet';

export const cube = (x: number) => x ** 3;
export const tan3 = (x: number) => 3 * x - 2;
ok(cube(1) === tan3(1) && cube(-2) === tan3(-2) && cube(-2) === -8, 'Tangente y = 3x − 2 trifft x³ bei 1 und bei −2');
export const sq = (x: number) => x * x;
export const secSlope = (h: number) => (sq(1 + h) - 1) / h;
ok(secSlope(1) === 3 && secSlope(0.5) === 2.5 && Math.abs(secSlope(0.1) - 2.1) < 1e-12, 'Sekanten 3; 2,5; 2,1');
ok(Math.abs(secSlope(1e-7) - 2) < 1e-6, 'Grenzlage: Steigung 2');
ok([0.01, 0.001].every((h) => Math.abs((Math.abs(h) - 0) / h - 1) < 1e-12 && Math.abs((Math.abs(-h) - 0) / -h + 1) < 1e-12), '|x|: rechts 1, links −1');
