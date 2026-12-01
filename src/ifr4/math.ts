// FR-V4: Zahlen des Videos mit Prüfungen. Partialsummen von ½ + ¼ + …, S = 1 + qS, die Falle q = 2, 0,999… = 1,
// der Klötzestapel mit Überhang ½·H_n und Oresmes Gruppen.
import {ok} from '../img/kitSet';

export const H = (n: number) => {
  let s = 0;
  for (let k = 1; k <= n; k++) s += 1 / k;
  return s;
};
export const HALF = Array.from({length: 7}, (_, k) => 1 - 2 ** -(k + 1));
ok(HALF[0] === 0.5 && HALF[1] === 0.75 && HALF[2] === 0.875, 'Partialsummen ½, ¾, ⅞');
ok(1 / (1 - 0.5) === 2, 'S = 2 für q = ½');
export const POW2 = [1, 3, 7, 15, 31];
ok(POW2.every((s, n) => s === 2 ** (n + 1) - 1), 'q = 2: Partialsummen 1, 3, 7, 15, 31');
export const NINES = [0.9, 0.99, 0.999, 0.9999];
ok(NINES.every((s, i) => Math.abs(1 - s - 10 ** -(i + 1)) < 1e-12), 'Abstand 10^(−n)');
// Klötze: rechtes Ende von Klotz k (von oben, 1-basiert) relativ zur Tischkante bei n Klötzen
export const rightEnd = (n: number, k: number) => {
  let s = 0;
  for (let j = k; j <= n; j++) s += 1 / (2 * j);
  return s;
};
ok(Math.abs(rightEnd(4, 1) - 25 / 24) < 1e-12 && rightEnd(4, 1) - 1 > 0 && Math.abs(rightEnd(3, 1) - 11 / 12) < 1e-12, '4 Klötze: 25/24 > 1, 3 Klötze: 11/12');
ok(rightEnd(31, 1) >= 2 && rightEnd(30, 1) < 2 && rightEnd(227, 1) >= 3 && rightEnd(226, 1) < 3, 'Überhang 2 ab 31, 3 ab 227 Klötzen');
ok(Math.abs(rightEnd(4, 1) - H(4) / 2) < 1e-12, 'Überhang = ½ H_n');
// Schwerpunktregel: die oberen k Klötze haben ihren Schwerpunkt genau über dem rechten Ende von Klotz k + 1
ok([1, 2, 3].every((k) => {
  let c = 0;
  for (let j = 1; j <= k; j++) c += rightEnd(4, j) - 0.5;
  return Math.abs(c / k - rightEnd(4, k + 1)) < 1e-12;
}), 'Schwerpunkte über den Kanten');
// Oresme
export const GROUPS: [number, number][] = [[3, 4], [5, 8], [9, 16]];
ok(GROUPS.every(([a, b]) => H(b) - H(a - 1) >= 0.5), 'jede Gruppe ≥ ½');
