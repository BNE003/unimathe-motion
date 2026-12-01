// IR-V5: Zahlen des Videos mit Prüfungen. Kein Produkt der Integrale, ln x im Rechteck e × 1, die Wahl von u.
import {ok} from '../img/kitSet';
import {integ} from '../iir/kitIntegral';

const E = Math.E;
const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) < e;
ok(near(integ((x) => x * x, 0, 1), 1 / 3) && near(integ((x) => x, 0, 1) ** 2, 1 / 4), '1/3 gegen 1/4');
ok(near(integ(Math.log, 1, E), 1) && near(integ(Math.exp, 0, 1), E - 1), 'ln x: 1, links e − 1');
ok(near(integ(Math.log, 1, E) + integ(Math.exp, 0, 1), E * 1), 'zusammen das Rechteck e · 1');
const F = (x: number) => x * Math.log(x) - x;
ok(near((F(2 + 1e-6) - F(2)) / 1e-6, Math.log(2), 1e-5), '(x ln x − x)′ = ln x');
const G = (x: number) => (x - 1) * Math.exp(x);
ok(near((G(1 + 1e-6) - G(1)) / 1e-6, 1 * Math.exp(1), 1e-5), '((x − 1)eˣ)′ = x eˣ');
const H = (x: number) => (Math.exp(x) * (Math.sin(x) - Math.cos(x))) / 2;
ok(near((H(0.7 + 1e-6) - H(0.7)) / 1e-6, Math.exp(0.7) * Math.sin(0.7), 1e-5), 'eˣ sin x: ½eˣ(sin x − cos x)');
