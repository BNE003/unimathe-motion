// GW-V3: Zahlen des Videos mit Prüfungen. Einseitige Grenzwerte, Pole von 1/x und 1/x², die Asymptote von
// (x² + x)/(x² + 1) mit Schranken M zu ε, der Schnittpunkt bei x = 1 und die Nullstellen von sin x / x.
import {ok} from '../img/kitSet';

export const sg = (x: number) => (x > 0 ? 1 : x < 0 ? -1 : NaN);
export const inv = (x: number) => 1 / x;
export const inv2 = (x: number) => 1 / (x * x);
ok(inv(0.1) === 10 && Math.round(inv(0.001)) === 1000, '1/0,1 = 10, 1/0,001 = 1000');
ok(inv(-0.001) < 0 && inv2(-0.001) > 0 && inv2(0.001) > 0, 'Vorzeichenprobe');
export const g = (x: number) => (x * x + x) / (x * x + 1);
ok(g(1) === 1, 'g(1) = 1: Schnitt mit der Asymptote');
export const XMAX = 1 + Math.SQRT2;
ok(Math.abs(g(XMAX) - (1 + Math.SQRT2) / 2) < 1e-12 && Math.abs(g(XMAX) - 1.207) < 0.001, 'Maximum 1,207 bei 1 + √2');
ok([1.5, 3, 10, 100].every((x) => g(x) > 1) && [0.5, -3, -10].every((x) => g(x) < 1), 'rechts von 1 über, links unter der Asymptote');
// Schranken: g(x) − 1 = (x − 1)/(x² + 1) < ε für x > M
export const M1 = 5 + Math.sqrt(14);
export const M2 = 10 + Math.sqrt(79);
const ab = (M: number, eps: number) => Array.from({length: 4000}, (_, i) => M + 1e-6 + i * 0.05).every((x) => Math.abs(g(x) - 1) < eps);
ok(ab(M1, 0.1) && Math.abs(g(M1 - 0.01) - 1) >= 0.1 - 1e-9 && ab(M2, 0.05), 'M = 8,74 zu ε = 0,1 und M = 18,89 zu ε = 0,05');
export const sinc = (x: number) => Math.sin(x) / x;
export const ZEROS = Array.from({length: 12}, (_, k) => (k + 1) * Math.PI);
ok(ZEROS.every((x) => Math.abs(sinc(x)) < 1e-12) && Math.abs(sinc(40)) < 0.03, 'sin x / x: Nullstellen kπ, bei 40 fast 0');
