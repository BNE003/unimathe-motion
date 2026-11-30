// IN-V2: Zahlen des Videos mit Prüfungen. Gauß: Instanzen des Schritts für n = 1 … 4, Treppe n = 4, Identität des Schritts.
import {ok} from '../img/kitSet';

export const gauss = (n: number) => (n * (n + 1)) / 2;
export const INST = [1, 2, 3, 4].map((n) => ({n, a: gauss(n), b: gauss(n + 1)}));

ok(INST.map((i) => `${i.a}⇒${i.b}`).join() === '1⇒3,3⇒6,6⇒10,10⇒15', 'Instanzen 1 ⇒ 3, 3 ⇒ 6, 6 ⇒ 10, 10 ⇒ 15');
ok([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((n) => gauss(n) === Array.from({length: n}, (_, k) => k + 1).reduce((s, v) => s + v, 0)), 'Gauß für n = 1 … 10');
ok(gauss(4) === 10 && gauss(4) + 5 === 15 && gauss(5) === 15, 'Treppe 10 + 5 = 15');
ok([-5, 0, 1, 2, 3, 7, 20].every((n) => gauss(n) + (n + 1) === ((n + 1) * (n + 2)) / 2), 'n(n+1)/2 + (n+1) = (n+1)(n+2)/2');
ok([1, 2, 3].every((n) => (n + 1) * (n / 2 + 1) === ((n + 1) * (n + 2)) / 2), 'Ausklammern (n+1)(n/2 + 1)');
ok([2, 3, 5].every((n) => (n + 1) ** 2 !== n + 1 ** 2), '(n+1)² ≠ n + 1²');
