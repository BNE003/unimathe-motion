// GW-V5: Zahlen des Videos mit Prüfungen. sin x / x am Taschenrechner, die drei Flächen am Einheitskreis,
// Grad gegen Bogenmaß, die Lupe (sin x ≈ x, cos x ≈ 1 − x²/2) und der Wettlauf x¹⁰ gegen eˣ.
import {ok} from '../img/kitSet';

ok(Math.abs(Math.sin(0.1) / 0.1 - 0.99833) < 5e-6 && Math.abs(Math.sin(0.01) / 0.01 - 0.99998) < 5e-6, 'Taschenrechner 0,99833 und 0,99998');
ok([0.75, 0.5, 0.2, 0.05].every((x) => Math.sin(x) / 2 < x / 2 && x / 2 < Math.tan(x) / 2), 'Dreieck < Sektor < Tangentendreieck');
ok([0.75, 0.3, 0.01].every((x) => Math.cos(x) <= Math.sin(x) / x && Math.sin(x) / x <= 1), 'cos x ≤ sin x / x ≤ 1');
export const DEG = Math.PI / 180;
ok(Math.abs(Math.sin(1e-6 * DEG) / 1e-6 - DEG) < 1e-9 && Math.abs(DEG - 0.01745) < 1e-5, 'in Grad: π/180 ≈ 0,017');
ok(Math.abs((1 - Math.cos(0.01)) / 1e-4 - 0.5) < 1e-5, '(1 − cos x)/x² → ½');
// Wettlauf: log10 von x¹⁰ und eˣ
export const L10 = (x: number) => 10 * Math.log10(x);
export const LE = (x: number) => x * Math.LOG10E;
let xc = 35;
for (let i = 0; i < 200; i++) xc = 10 * Math.log(xc);
export const XC = xc;
ok(Math.abs(XC - 35.77) < 0.01 && Math.abs(L10(XC) - LE(XC)) < 1e-9, 'Überholen bei 35,8');
ok(Math.abs(Math.exp(10) - 22026.47) < 0.01 && L10(10) === 10, 'x = 10: 10¹⁰ gegen 22 026');
ok([40, 60, 100].every((x) => LE(x) > L10(x)) && [2, 10, 30].every((x) => LE(x) < L10(x)), 'zwischen 1,12 und 35,8 führt x¹⁰, danach eˣ');
