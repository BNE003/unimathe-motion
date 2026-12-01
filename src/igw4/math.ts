// GW-V4: Zahlen des Videos mit Prüfungen. Drei Brüche vom Typ 0/0, Kürzen bei (x² − 4)/(x − 2),
// Erweitern bei (√(1 + x) − 1)/x, Einklemmen bei x·sin(1/x).
import {ok} from '../img/kitSet';

export const P3: ((x: number) => number)[] = [(x) => x / x, (x) => (x * x) / x, (x) => x / (x * x)];
ok(Math.abs(P3[0](1e-9) - 1) < 1e-12 && Math.abs(P3[1](1e-9)) < 1e-8 && P3[2](1e-9) > 1e8, 'x/x → 1, x²/x → 0, x/x² → ∞');
export const q4 = (x: number) => (x * x - 4) / (x - 2);
ok([1.9, 1.99, 2.01, 2.1].every((x) => Math.abs(q4(x) - (x + 2)) < 1e-9) && Number.isNaN(q4(2)), '(x² − 4)/(x − 2) = x + 2 für x ≠ 2');
export const h = (x: number) => (Math.sqrt(1 + x) - 1) / x;
export const HV = [0.1, 0.01, 0.001].map(h);
ok(Math.abs(HV[0] - 0.4881) < 5e-5 && Math.abs(HV[1] - 0.4988) < 5e-5 && Math.abs(HV[2] - 0.49988) < 5e-6, 'Werte 0,4881; 0,4988; 0,49988');
ok([0.5, -0.5, 2].every((x) => Math.abs(h(x) - 1 / (Math.sqrt(1 + x) + 1)) < 1e-12), 'erweitert: 1/(√(1 + x) + 1)');
export const xs = (x: number) => x * Math.sin(1 / x);
ok(Array.from({length: 2000}, (_, i) => (i - 1000) / 2001 + 1e-7).every((x) => Math.abs(xs(x)) <= Math.abs(x) + 1e-15), '−|x| ≤ x·sin(1/x) ≤ |x|');
