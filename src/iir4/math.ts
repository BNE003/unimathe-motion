// IR-V4: Zahlen des Videos mit Prüfungen. Substitution u = x²: Streifen behalten ihre Fläche, Dehnung 2x,
// ∫₀¹ 2x e^(x²) dx = e − 1, Grenzen bei u = x² + 1: 156 statt 4.
import {ok} from '../img/kitSet';
import {integ} from '../iir/kitIntegral';

const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) < e;
export const fx = (x: number) => 2 * x * Math.exp(x * x);
export const fu = (u: number) => Math.exp(u);
export const STRIPS: [number, number][] = [
  [0.2, 0.3],
  [0.8, 0.9],
];
export const stripArea = ([a, b]: [number, number]) => integ(fx, a, b, 200);
ok(STRIPS.every((s) => near(stripArea(s), integ(fu, s[0] ** 2, s[1] ** 2, 200))), 'Jeder Streifen behält seine Fläche');
ok(Math.round(stripArea(STRIPS[0]) * 1000) === 53 && Math.round(stripArea(STRIPS[1]) * 1000) === 351, 'Flächen 0,053 und 0,351');
ok(near(0.3 ** 2 - 0.2 ** 2, 0.05) && near(0.9 ** 2 - 0.8 ** 2, 0.17), 'Breiten 0,05 (×0,5) und 0,17 (×1,7)');
ok(near(integ(fx, 0, 1), Math.E - 1) && Math.round((Math.E - 1) * 100) === 172, '∫₀¹ 2x e^(x²) dx = e − 1 ≈ 1,72');
ok(near(integ((x) => 2 * x * (x * x + 1) ** 3, 0, 2), 156) && (5 ** 4 - 1) / 4 === 156 && 2 ** 4 / 4 === 4, '156, falsch 4');
