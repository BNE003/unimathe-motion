// IR-V3: Zahlen des Videos mit Prüfungen. Flächenfunktion und Hauptsatz, Kosinus → Sinus, F(b) − F(a) mit +C.
import {ok} from '../img/kitSet';
import {integ} from '../iir/kitIntegral';

const P = Math.PI;
const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) < e;
export const f1 = (x: number) => 1 + 0.5 * Math.sin(1.3 * x) + 0.15 * x;
export const A1 = (x: number) => integ(f1, 0, x, 200);
// Differenzenquotient der Flächenfunktion nähert f
ok([0.5, 1.2, 2].every((x) => near((A1(x + 1e-4) - A1(x)) / 1e-4, f1(x), 1e-3)), 'A′(x) = f(x)');
ok(near(integ(Math.cos, 0, P / 2), 1) && near(integ(Math.cos, 0, P), 0, 1e-9), 'Kosinus: Maximum 1 bei π/2, 0 bei π');
ok([0.3, 1, 2.5].every((x) => near(integ(Math.cos, 0, x), Math.sin(x))), 'Flächenfunktion des Kosinus ist der Sinus');
export const F = (x: number, c: number) => x ** 3 / 3 + c;
export const CS = [0, 0.8, 1.6];
ok(CS.every((c) => near(F(2, c) - F(0, c), 8 / 3)), 'F(2) − F(0) = 8/3 für jedes C');
export const gauss = (x: number) => Math.exp(-x * x);
export const AG = (x: number) => integ(gauss, 0, x, 120);
ok(near(AG(3), Math.sqrt(P) / 2, 1e-4), 'Flächenfunktion von e^(−x²) strebt gegen √π/2');
