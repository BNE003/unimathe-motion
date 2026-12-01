// IR-V7: Zahlen des Videos mit Prüfungen. Kugel aus Scheiben, Fläche zwischen x und x², Federarbeit, der Stein.
import {ok} from '../img/kitSet';
import {integ} from '../iir/kitIntegral';

const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) < e;
ok([1, 2.5].every((r) => near(Math.PI * integ((x) => r * r - x * x, -r, r), (4 / 3) * Math.PI * r ** 3)), 'Kugel: 4/3 π r³');
ok(near(integ((x) => x - x * x, 0, 1), 1 / 6) && near(integ((x) => x + 0.3 - (x * x + 0.3), 0, 1), 1 / 6), 'Fläche 1/6, auch verschoben');
export const D = 100;
export const S = 0.1;
ok(near(integ((x) => D * x, 0, S), 0.5) && near(0.5 * D * S * S, 0.5), 'Feder: ½ D s² = 0,5 J');
ok(near(integ((t) => 10 * t, 0, 2), 20) && 5 * 2 ** 2 === 20, 'Stein: 5t², 20 m nach 2 s');
