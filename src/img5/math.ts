// MG-V5: Kongruenz modulo 3 als Punktmenge in ℤ × ℤ, Klassen, Gegenbeispiel „Abstand ≤ 1“. Mit Prüfungen.
import {ok} from '../img/kitSet';

export const N = 6;
export const ZS = Array.from({length: 2 * N + 1}, (_, i) => i - N);
export const mod3 = (n: number) => ((n % 3) + 3) % 3;
export const R3 = (a: number, b: number) => mod3(a - b) === 0;
export const LE = (a: number, b: number) => a <= b;
export const NB = (a: number, b: number) => Math.abs(a - b) <= 1;
export const cls = (a: number) => ZS.filter((b) => R3(a, b));
export const TRANS: [number, number, number] = [-5, -2, 4];

const all = (f: (a: number, b: number) => boolean) => ZS.every((a) => ZS.every((b) => f(a, b)));
ok(ZS.every((a) => R3(a, a)), 'reflexiv');
ok(all((a, b) => R3(a, b) === R3(b, a)), 'symmetrisch');
ok(ZS.every((a) => ZS.every((b) => ZS.every((c) => !(R3(a, b) && R3(b, c)) || R3(a, c)))), 'transitiv');
ok(!all((a, b) => LE(a, b) === LE(b, a)), '≤ nicht symmetrisch');
ok(R3(TRANS[0], TRANS[1]) && R3(TRANS[1], TRANS[2]) && R3(TRANS[0], TRANS[2]), 'Sprünge −5 → −2 → 4');
ok(cls(0).join() === '-6,-3,0,3,6' && cls(3).join() === cls(0).join(), '[0] = [3]');
ok(new Set(ZS.map((a) => cls(a).join())).size === 3, 'drei Klassen');
ok(ZS.every((b) => [0, 1, 2].filter((a) => cls(a).includes(b)).length === 1), 'jede Zahl in genau einer Klasse');
ok(NB(0, 1) && NB(1, 2) && !NB(0, 2), 'Abstand ≤ 1 nicht transitiv');
// Ganze Zahlen auf einen Kreis mit Umfang 3: dieselbe Klasse, derselbe Punkt
ok(ZS.every((a) => Math.abs(Math.cos((2 * Math.PI * a) / 3) - Math.cos((2 * Math.PI * mod3(a)) / 3)) < 1e-9), 'Aufwickeln');
