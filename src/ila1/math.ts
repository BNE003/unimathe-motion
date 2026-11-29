// Mathematik von LA-V1 „Gerade bleibt gerade“. Alle Zahlen im Bild kommen von hier.
import {M2, mul, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('LA-V1 Mathe: ' + msg);
};
export const M: M2 = [
  [2, 1],
  [0, 1],
];
export const U: P2 = [1, 0];
export const V: P2 = [0, 2];
export const f = (p: P2): P2 => mul(M, p);
export const g = (p: P2): P2 => [p[0] + 1, p[1]]; // Verschiebung
export const h = (p: P2): P2 => [p[0], p[1] + 0.5 * p[0] * p[0]]; // biegt waagerechte Linien

check(f(U).join() === '2,0' && f(V).join() === '2,2' && f([1, 2]).join() === '4,2', 'f(u), f(v), f(u + v) = (4, 2)');
check(g([0, 0]).join() === '1,0', 'g(0) = (1, 0)');
check(h([0, 0]).join() === '0,0' && h([2, 0]).join() === '2,2' && h(U).map((x) => 2 * x).join() === '2,1', 'h(0) = 0, h(2u) = (2, 2), 2h(u) = (2, 1)');
