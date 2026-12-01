// IR-V1: Zahlen des Videos mit Prüfungen. Unter- und Obersummen von x² auf [0, 2], die Lücke 4·Δx, Grenzwert 8/3.
import {ok} from '../img/kitSet';
import {riemann, sqr} from '../iir/kitIntegral';

export const NS = [4, 8, 16, 32, 64];
export const low = (n: number) => riemann(sqr, 0, 2, n, 'l');
export const up = (n: number) => riemann(sqr, 0, 2, n, 'r');
const r2 = (x: number) => Math.round(x * 100) / 100;
ok(low(4) === 1.75 && up(4) === 3.75, 'n = 4: 1,75 und 3,75');
ok(r2(low(8)) === 2.19 && r2(up(8)) === 3.19 && r2(low(16)) === 2.42 && r2(low(64)) === 2.6, 'Untersummen 2,19; 2,42; 2,60, Obersumme 3,19');
ok(NS.every((n) => Math.abs(up(n) - low(n) - 4 * (2 / n)) < 1e-12), 'Lücke = 4 · Δx');
ok(Math.abs(low(4096) - 8 / 3) < 1e-2 && Math.abs(up(4096) - 8 / 3) < 1e-2 && r2(8 / 3) === 2.67, 'Grenzwert 8/3 ≈ 2,67');
ok(20 * 10 === 200 && (10 * 20) / 2 === 100, 'Rechteck 200 m, Dreieck 100 m');
