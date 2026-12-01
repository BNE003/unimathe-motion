// IR-V2: Zahlen des Videos mit Prüfungen. Sinus mit Vorzeichen, Betrag, Mittelwert 2/π, Abschätzung von e^(−x²).
import {ok} from '../img/kitSet';
import {integ} from '../iir/kitIntegral';

const P = Math.PI;
const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) < e;
ok(near(integ(Math.sin, 0, P), 2) && near(integ(Math.sin, P, 2 * P), -2) && near(integ(Math.sin, 0, 2 * P), 0), 'Sinus: 2, −2, 0');
ok(near(integ((x) => Math.abs(Math.sin(x)), 0, 2 * P, 2000), 4, 1e-5), 'Betrag: 4');
export const MEAN = 2 / P;
ok(Math.round(MEAN * 100) === 64, 'Mittelwert 2/π ≈ 0,64');
export const XM = Math.asin(MEAN);
ok(near(Math.sin(XM), MEAN) && near(Math.sin(P - XM), MEAN), 'Sinus erreicht den Mittelwert');
export const gauss = (x: number) => Math.exp(-x * x);
export const GI = integ(gauss, 0, 1);
ok(Math.round(Math.exp(-1) * 100) === 37 && Math.round(GI * 1000) === 747, 'e^(−1) ≈ 0,37, Integral ≈ 0,747');
