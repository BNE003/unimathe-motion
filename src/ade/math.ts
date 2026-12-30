// Zahlen der Aufgabe, beim Laden nachgerechnet.
type M = number[][];
export const det = (m: M): number => (m.length === 1 ? m[0][0] : m[0].reduce((s, v, j) => s + (j % 2 ? -1 : 1) * v * det(m.slice(1).map((r) => r.filter((_, k) => k !== j))), 0));
export const A = (a: number): M => [[a, 1, 1, 0], [1, a, 0, 1], [1, 0, a, 1], [0, 1, 1, a]];
export const d = (a: number) => a * a * (a - 2) * (a + 2);
const eq = (x: number, y: number, w: string) => {
  if (Math.abs(x - y) > 1e-9) throw new Error('ADE: ' + w);
};
for (const a of [-3, -2, -0.5, 0, 1, 2, 2.5]) {
  const m = A(a);
  eq(det(m), d(a), 'Behauptung');
  for (let j = 0; j < 4; j++) eq(m.reduce((s, r) => s + r[j], 0), a + 2, 'Spaltensumme');
  eq((a + 2) * det([[1, 1, 1, 1], m[1], m[2], m[3]]), d(a), 'Faktor');
  const c = [[1, 0, 0, 0], [1, a - 1, -1, 0], [1, -1, a - 1, 0], [0, 1, 1, a]];
  eq((a + 2) * det(c), d(a), 'Spalten');
  eq((a + 2) * det(c.slice(1).map((r) => r.slice(1))), d(a), 'Zeile I');
  eq((a + 2) * a * det([[a - 1, -1], [-1, a - 1]]), d(a), 'Rest');
  eq((a - 1) ** 2 - 1, a * (a - 2), 'Binom');
}
for (const v of [[0, -1, 1, 0], [-1, 0, 0, 1]]) for (const r of A(0)) eq(r.reduce((s, x, i) => s + x * v[i], 0), 0, 'Kern');
