// LG-V4: Zahlen des Videos mit Prüfungen. a_n = 1/n gegen 0 (ε = 0,3 → N = 4, ε = 0,1 → N = 11),
// b_n = 0, 1, 0, 1, … konvergiert nicht gegen 0 (ε = ½).
import {ok} from '../img/kitSet';

export const a = (n: number) => 1 / n;
export const b = (n: number) => (n % 2 === 0 ? 1 : 0);
// kleinstes N, ab dem alle Glieder im Schlauch liegen (geprüft bis n = 2000)
export const minN = (eps: number) => {
  for (let N = 1; N < 2000; N++) {
    let all = true;
    for (let n = N; n < 2000; n++) if (!(Math.abs(a(n)) < eps)) all = false;
    if (all) return N;
  }
  return -1;
};
export const EPS1 = 0.3;
export const EPS2 = 0.1;
export const N1 = minN(EPS1);
export const N2 = minN(EPS2);
// Gegenstelle für b_n: zu jedem N ein gerades n ≥ N
export const witness = (N: number) => (N % 2 === 0 ? N : N + 1);

ok(N1 === 4 && !(a(3) < EPS1), 'ε = 0,3: N = 4, 1/3 liegt draußen');
ok(N2 === 11 && !(a(10) < EPS2), 'ε = 0,1: N = 11, 1/10 ist nicht < 0,1');
ok([0.3, 0.1, 0.05, 0.01].every((e) => minN(e) <= Math.floor(1 / e) + 1), 'jedes N > 1/ε genügt');
ok(witness(5) === 6 && witness(12) === 12 && b(6) === 1 && b(12) === 1, 'Gegenstellen 6 und 12');
ok([1, 2, 5, 12, 99].every((N) => witness(N) >= N && Math.abs(b(witness(N))) >= 0.5), 'für jedes N: |b_n| ≥ ½');
