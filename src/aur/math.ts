// Zahlen der Aufgabe, beim Laden nachgerechnet.
const ok = (b: boolean, w: string) => {
  if (!b) throw new Error('AUR: ' + w);
};
// a) zwei Beispiele aus M1, Summe und Vielfaches
const m1 = ([a, b, c, d]: number[]) => a + d === b - c;
const A = [1, 5, 2, 2];
const B = [-3, 4, 6, 1];
ok(m1([0, 0, 0, 0]) && m1(A) && m1(B) && m1(A.map((v, i) => v + B[i])) && m1(A.map((v) => -2.5 * v)), 'M1');
// b) Nullpolynom p = c0 + c1 x + c2 x²
const p0 = [0, 0, 0];
const links = p0[1] + 2 * p0[2];
const rechts = p0[0] + 1;
ok(links === 0 && rechts === 1, 'M2');
// c) zwei Folgen mit der Regel, ihre Summe und das Halbe davon
const folge = (a: number, b: number) => {
  const f = [a, b];
  while (f.length < 5) f.push(f[f.length - 1] + f[f.length - 2]);
  return f;
};
export const F = folge(1, 1);
export const G = folge(2, 1);
export const SUM = F.map((v, i) => v + G[i]);
export const LAM = 0.5;
const regel = (f: number[]) => f.every((v, i) => i < 2 || Math.abs(v - f[i - 1] - f[i - 2]) < 1e-9);
ok(regel(F) && regel(G) && regel(SUM) && regel(SUM.map((v) => LAM * v)) && F.join() === '1,1,2,3,5', 'M3');
// d) Gegenbeispiel
const m4 = (v: number[]) => Number.isInteger(v[0] + v[1]);
export const V: [number, number, number] = [1, 0, 0];
ok(m4([0, 0, 0]) && m4(V) && !m4(V.map((x) => x / 2)), 'M4');
