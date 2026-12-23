// Mathematik des Videos: Eigenwerte von A = (4 1 1; 1 3 2; 1 2 3) über Zeilensummen, Spur und Determinante.
// Ganzzahlig exakt gerechnet. Schlägt etwas fehl, bricht das Laden ab.

const assert = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`EW-Assertion fehlgeschlagen: ${msg}`);
};
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
const eq = (a: number[], b: number[]) => a.length === b.length && a.every((v, i) => v === b[i]);

export const A: number[][] = [[4, 1, 1], [1, 3, 2], [1, 2, 3]];
export const LAMBDA = [6, 1, 3]; // λ₁ blau, λ₂ gelb, λ₃ türkis

// Zeilensummen und A·(1,1,1) = 6·(1,1,1)
export const ROWSUM = A.map(sum);
assert(eq(ROWSUM, [6, 6, 6]), 'Zeilensummen 6, 6, 6');
const mul = (M: number[][], v: number[]) => M.map((r) => sum(r.map((x, i) => x * v[i])));
assert(eq(mul(A, [1, 1, 1]), [6, 6, 6]), 'A·(1,1,1) = 6·(1,1,1)');

// Spur
export const TRACE = A[0][0] + A[1][1] + A[2][2];
assert(TRACE === 10 && TRACE - LAMBDA[0] === 4, 'Spur 10, λ₂ + λ₃ = 4');

// Sarrus: Felder [Zeile, Spalte] im erweiterten Schema 3×5 (Spalten 4, 5 = Kopien von 1, 2), daraus werden die Linien gezeichnet
export const EXT = A.map((r) => [...r, r[0], r[1]]);
export type Diag = {cells: [number, number][]; f: number[]; p: number};
const diag = (cells: [number, number][]): Diag => {
  const f = cells.map(([i, j]) => EXT[i][j]);
  return {cells, f, p: f.reduce((a, b) => a * b, 1)};
};
export const DOWN: Diag[] = [0, 1, 2].map((k) => diag([[0, k], [1, k + 1], [2, k + 2]]));
export const UP: Diag[] = [0, 1, 2].map((k) => diag([[2, k], [1, k + 1], [0, k + 2]]));
// Faktoren und Produkte genau wie im Video, in Leserichtung der Linie
[[4, 3, 3, 36], [1, 2, 1, 2], [1, 1, 2, 2]].forEach((x, k) => assert(eq([...DOWN[k].f, DOWN[k].p], x), `absteigende Diagonale ${k + 1}`));
[[1, 3, 1, 3], [2, 2, 4, 16], [3, 1, 1, 3]].forEach((x, k) => assert(eq([...UP[k].f, UP[k].p], x), `aufsteigende Diagonale ${k + 1}`));
export const DET = sum(DOWN.map((d) => d.p)) - sum(UP.map((d) => d.p));
assert(DET === 18 && 36 + 2 + 2 - 3 - 16 - 3 === 18, 'det(A) = 18');
// Gegenprobe: Entwicklung nach der ersten Zeile
const minor = (i: number, j: number) => {
  const m = A.filter((_, r) => r !== i).map((r) => r.filter((_, c) => c !== j));
  return m[0][0] * m[1][1] - m[0][1] * m[1][0];
};
assert(A[0][0] * minor(0, 0) - A[0][1] * minor(0, 1) + A[0][2] * minor(0, 2) === DET, 'Determinante, Laplace');
assert(DET / LAMBDA[0] === 3, 'λ₂ · λ₃ = 3');

// Rätsel: 1 und 3 sind (bis auf Reihenfolge) die einzigen Lösungen von s = 4, p = 3
assert(LAMBDA[1] + LAMBDA[2] === 4 && LAMBDA[1] * LAMBDA[2] === 3 && 4 * 4 - 4 * 3 === 4, 'λ₂, λ₃ = 1, 3');

// Charakteristisches Polynom im Hook: −λ³ + 10λ² − 27λ + 18, Koeffizienten aus Spur, Hauptminoren, Determinante
const C2 = minor(0, 0) + minor(1, 1) + minor(2, 2);
assert(C2 === 27, 'Summe der Hauptminoren 27');
export const char = (l: number) => -(l ** 3) + TRACE * l * l - C2 * l + DET;
const detShift = (l: number) => {
  const M = A.map((r, i) => r.map((x, j) => x - (i === j ? l : 0)));
  return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
};
for (let l = -5; l <= 9; l++) assert(char(l) === detShift(l), `charakteristisches Polynom bei λ = ${l}`);
LAMBDA.forEach((l) => assert(char(l) === 0, `λ = ${l} ist Nullstelle`));
// echte Eigenvektoren zu allen drei Eigenwerten
([[6, [1, 1, 1]], [1, [0, 1, -1]], [3, [-2, 1, 1]]] as [number, number[]][]).forEach(([l, v]) => assert(eq(mul(A, v), v.map((x) => l * x)), `Eigenvektor zu ${l}`));

export const EW_OK = true;
