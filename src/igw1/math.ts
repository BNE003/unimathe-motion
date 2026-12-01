// GW-V1: Zahlen des Videos mit Prüfungen. Das Loch bei (x² − 1)/(x − 1), drei Wege zur 1, die Falle sin(π/x).
import {ok} from '../img/kitSet';

export const f1 = (x: number) => (x * x - 1) / (x - 1);
export const TAB = [0.9, 0.99, 1.01];
ok(TAB.map((x) => Math.round(f1(x) * 1e9) / 1e9).join() === [1.9, 1.99, 2.01].join(), 'Tabelle 1,9; 1,99; 2,01');
ok(Number.isNaN(f1(1)), 'bei 1: 0/0');
// drei Folgen gegen 1
export const SEQ: ((n: number) => number)[] = [(n) => 1 - 1 / n, (n) => 1 + 1 / n, (n) => 1 + (-1) ** n / n];
ok(SEQ.every((s) => Math.abs(f1(s(100000)) - 2) < 1e-4 && [2, 3, 4, 5].every((n) => s(n) !== 1)), 'alle drei Folgen: f(x_n) → 2, x_n ≠ 1');
// Taschenrechner-Falle
export const g1 = (x: number) => Math.sin(Math.PI / x);
export const ZERO = [0.1, 0.01, 0.001];
ok(ZERO.every((x) => Math.abs(g1(x)) < 1e-9), 'sin(π/x) = 0 bei 0,1; 0,01; 0,001');
export const ONE = [1, 2, 3, 4, 5].map((k) => 2 / (4 * k + 1));
ok(ONE.every((x) => Math.abs(g1(x) - 1) < 1e-9) && Math.abs(ONE[0] - 0.4) < 1e-12 && Math.abs(ONE[1] - 2 / 9) < 1e-12, 'sin(π/x) = 1 bei 2/5, 2/9, 2/13, …');
export const ZS = [2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => 1 / n);
ok(ZS.every((x) => Math.abs(g1(x)) < 1e-9), 'sin(π/x) = 0 bei 1/n');
