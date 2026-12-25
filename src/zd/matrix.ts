// Mathematik des Videos: Die Matrix, sechs Zeilenoperationen Z_i ← Z_i − Z_j (i ≠ j) und die Determinante nach jedem Schritt.
// Alle Zahlen im Bild kommen aus STEPS. Die Determinante wird unabhängig davon über alle 24 Permutationen nachgerechnet.
export type Mat = number[][];
export const A: Mat = [[2, 1, 1, 1], [1, 2, 1, 1], [1, 1, 2, 1], [1, 1, 1, 2]];
export type Op = {dst: number; src: number}; // Zeile dst wird Zeile dst minus Zeile src
export const OPS: Op[] = [{dst: 1, src: 0}, {dst: 2, src: 0}, {dst: 3, src: 0}, {dst: 0, src: 1}, {dst: 0, src: 2}, {dst: 0, src: 3}];
const apply = (m: Mat, o: Op): Mat => m.map((r, i) => (i === o.dst ? r.map((v, j) => v - m[o.src][j]) : [...r]));
export const STEPS: Mat[] = OPS.reduce<Mat[]>((l, o) => [...l, apply(l[l.length - 1], o)], [A]);
export const TRI = STEPS[6];

const perms = (n: number): number[][] => (n === 0 ? [[]] : perms(n - 1).flatMap((p) => Array.from({length: n}, (_, k) => [...p.slice(0, k), n - 1, ...p.slice(k)])));
const sign = (p: number[]) => (p.reduce((s, v, i) => s + p.slice(i + 1).filter((w) => w < v).length, 0) % 2 ? -1 : 1);
export const det = (m: Mat) => perms(m.length).reduce((s, p) => s + sign(p) * p.reduce((q, c, r) => q * m[r][c], 1), 0);
export const minor = (m: Mat, j: number): Mat => m.slice(1).map((r) => r.filter((_, k) => k !== j));
const ok = (c: boolean, t: string) => { if (!c) throw new Error('Mathematik: ' + t); };
const same = (x: Mat, y: Mat) => JSON.stringify(x) === JSON.stringify(y);
OPS.forEach((o) => ok(o.src !== o.dst, 'i ≠ j'));
STEPS.forEach((m, k) => ok(det(m) === 5, `Determinante nach Schritt ${k}`));
ok(same(STEPS[3], [[2, 1, 1, 1], [-1, 1, 0, 0], [-1, 0, 1, 0], [-1, 0, 0, 1]]), 'nach den ersten drei Schritten');
ok(same([STEPS[4][0], STEPS[5][0], TRI[0]], [[3, 0, 1, 1], [4, 0, 0, 1], [5, 0, 0, 0]]), 'erste Zeile');
ok(TRI.every((r, i) => r.every((v, j) => j <= i || v === 0)) && TRI.reduce((s, r, i) => s * r[i], 1) === 5, 'untere Dreiecksmatrix, Produkt der Diagonale');
ok(A[0].reduce((s, v, j) => s + (j % 2 ? -1 : 1) * v * det(minor(A, j)), 0) === 5, 'Laplace-Entwicklung');
