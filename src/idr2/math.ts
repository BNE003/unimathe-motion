// DR-V2: Zahlen des Videos mit Prüfungen. (x·x)' gegen 1·1, das Rechteck, Streckungen, sin 2x, e^(x²).
import {ok} from '../img/kitSet';

ok(2 * 1 !== 1 * 1, '(x·x)′ = 2x, nicht 1');
// Rechteck: Zuwachs = v·Δu + u·Δv + Δu·Δv
export const U = 4;
export const V = 2.6;
ok([0.6, 0.15, 0.01].every((d) => Math.abs((U + d) * (V + 0.75 * d) - U * V - (V * d + U * 0.75 * d + 0.75 * d * d)) < 1e-12), 'Zuwachs = zwei Streifen + Eckstück');
// Streckungen multiplizieren sich: g′ = 3, f′ = 5 → 15
export const G1 = 3;
export const F1 = 5;
ok(G1 * F1 === 15, 'Zahnräder 3 · 5 = 15');
const d = (f: (x: number) => number, x: number) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
ok(Math.abs(d((x) => Math.sin(2 * x), 0.3) - 2 * Math.cos(0.6)) < 1e-6, '(sin 2x)′ = 2 cos 2x');
export const E2 = 2 * Math.E;
ok(Math.abs(d((x) => Math.exp(x * x), 1) - E2) < 1e-5 && Math.abs(E2 - 5.44) < 0.005, '(e^(x²))′ bei 1 = 2e ≈ 5,44');
