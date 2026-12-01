// DR-V6: Zahlen des Videos mit Prüfungen. Taylor-Polynome des Sinus, Werte und Fehler bei x = 1, e^x.
import {ok} from '../img/kitSet';

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
export const T = (n: number) => (x: number) => {
  let s = 0;
  for (let k = 1; k <= n; k += 2) s += ((k % 4 === 1 ? 1 : -1) * x ** k) / fact(k);
  return s;
};
ok(T(1)(1) === 1 && Math.abs(T(3)(1) - 0.83333) < 5e-6 && Math.abs(T(5)(1) - 0.841667) < 5e-7, 'T1, T3, T5 bei 1');
ok(Math.abs(Math.sin(1) - 0.8415) < 5e-5, 'sin 1 ≈ 0,8415');
const err = [1, 3, 5].map((n) => Math.abs(Math.sin(1) - T(n)(1)));
ok(err[0] / err[1] > 10 && err[1] / err[2] > 10, 'jede Stufe: Fehler mehr als zehnmal kleiner');
ok(Math.abs(T(3)(1) - Math.sin(1)) < 0.01 && Math.abs(T(5)(2) - Math.sin(2)) < 0.03, 'T3 trägt bis 1, T5 bis 2');
export const E = (n: number) => (x: number) => {
  let s = 0;
  for (let k = 0; k <= n; k++) s += x ** k / fact(k);
  return s;
};
ok(Math.abs(E(2)(0.1) - 1.105) < 1e-12 && Math.abs(Math.exp(0.1) - 1.10517) < 5e-6, 'T2 von e^x bei 0,1 = 1,105');
ok(Math.abs(E(20)(1) - Math.E) < 1e-12, 'Exponentialreihe');
