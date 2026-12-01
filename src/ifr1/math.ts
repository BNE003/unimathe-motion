// FR-V1: Zahlen des Videos mit Prüfungen. 1/n und die −1, die Folge 0, 1, 0, ½, …, das Endstück und N durch Abschätzen.
import {ok} from '../img/kitSet';

export const range = (n0: number, n1: number) => Array.from({length: n1 - n0 + 1}, (_, i) => n0 + i);
export const inv = range(1, 40).map((n) => 1 / n);
// Rückblick: ε = 0,3 → N = 4, ε = 0,1 → N = 11 (wie LG-V4)
export const firstN = (f: (n: number) => number, a: number, eps: number) => {
  for (let N = 1; N < 5000; N++) if (range(N, N + 4000).every((n) => Math.abs(f(n) - a) < eps)) return N;
  return -1;
};
ok(firstN((n) => 1 / n, 0, 0.3) === 4 && firstN((n) => 1 / n, 0, 0.1) === 11, '1/n: N = 4 und 11');
// Irrtum 1: Abstand zu −1 ist 1 + 1/n > 1
export const DIST = range(1, 4).map((n) => 1 / n + 1);
ok(range(1, 100000).every((n) => 1 / n + 1 > 1) && firstN((n) => 1 / n, -1, 0.5) === -1, '1/n kommt nie in den Schlauch ½ um −1');
ok(Math.abs(DIST[2] - 4 / 3) < 1e-12 && DIST[3] === 1.25, 'Abstände 2; 1,5; 1,33; 1,25');
// Irrtum 2: c_n = (1 + (−1)^n)/n
export const c = (n: number) => (1 + (-1) ** n) / n;
export const CV = range(1, 30).map(c);
export const NC1 = firstN(c, 0, 0.3);
export const NC2 = firstN(c, 0, 0.1);
ok(NC1 === 7 && NC2 === 21, 'c_n: N = 7 zu ε = 0,3 und N = 21 zu ε = 0,1');
ok(CV.slice(0, 6).join() === [0, 1, 0, 0.5, 0, 1 / 3].join(), 'c_n = 0, 1, 0, ½, 0, ⅓');
// Endstück: die ersten acht Glieder (stellvertretend für tausend) werden wild
export const WILD = [6, -5, 7.5, -3, 4, -6.5, 2.5, -4];
export const K = Math.max(...WILD.map(Math.abs));
ok(K === 7.5, 'Schranke 7,5');
// N finden: (2n + 1)/(n + 3) → 2, Abstand 5/(n + 3)
export const a4 = (n: number) => (2 * n + 1) / (n + 3);
export const d4 = (n: number) => 5 / (n + 3);
ok(range(1, 200).every((n) => Math.abs(Math.abs(a4(n) - 2) - d4(n)) < 1e-12), '|a_n − 2| = 5/(n + 3)');
export const NEXACT = firstN(a4, 2, 0.1);
export const NEST = Math.floor(5 / 0.1) + 1;
ok(NEXACT === 48, 'kleinstes N = 48');
ok(NEST === 51 && range(51, 5000).every((n) => 5 / n < 0.1) && !(5 / 50 < 0.1), 'abgeschätzt N = 51');
ok(range(1, 1000).every((n) => d4(n) < 5 / n), '5/(n + 3) < 5/n');
