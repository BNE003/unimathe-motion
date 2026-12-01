// FR-V2: Zahlen des Videos mit Prüfungen. Drei Brüche vom Typ ∞/∞, der Streifen um das Quadrat, Zinseszins gegen e.
import {ok} from '../img/kitSet';

export const q1 = (n: number) => (3 * n * n + 2 * n) / (n * n - 5);
export const q2 = (n: number) => (4 * n + 1) / (n * n + 1);
export const q3 = (n: number) => (n ** 3) / (2 * n * n + 1);
ok(Math.abs(q1(1e6) - 3) < 1e-5 && q2(1e6) < 1e-5 && q3(1e6) > 1e5, 'Grenzwerte 3, 0, ∞');
ok(Math.abs(q1(10) - 320 / 95) < 1e-12 && q1(10).toFixed(3) === '3.368' && q1(100).toFixed(3) === '3.022' && q1(1000).toFixed(3) === '3.002', 'Quotienten 3,368; 3,022; 3,002');
// Streifen: Quadrat mit Seite s, L-Streifen der Fläche 1 hat Breite d = √(s² + 1) − s
export const strip = (s: number) => Math.sqrt(s * s + 1) - s;
ok(Math.abs(strip(10) - (Math.sqrt(101) - 10)) < 1e-15 && Math.abs(strip(10) - 0.05) < 2e-4 && Math.abs(strip(100) - 0.005) < 2e-7, 'Breiten ≈ 1/20 und 1/200');
ok(Math.abs((10 + strip(10)) ** 2 - 100 - 1) < 1e-12, 'Streifen hat Fläche 1');
// Zinseszins
export const comp = (n: number) => (1 + 1 / n) ** n;
export const ZN = [1, 2, 12, 365];
export const ZV = ZN.map(comp);
ok(ZV[0] === 2 && ZV[1] === 2.25 && ZV[2].toFixed(2) === '2.61' && ZV[3].toFixed(2) === '2.71' && ZV.every((v) => v < Math.E), 'Zinsen 2; 2,25; 2,61; 2,71 < e');
