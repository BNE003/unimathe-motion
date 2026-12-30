// Zahlen der Aufgabe, beim Laden nachgerechnet: E = {x² + xy + y² = 3}, Abstand zum Ursprung
export type P2 = [number, number];
export const q = ([x, y]: P2) => x * x + x * y + y * y;
export const f = ([x, y]: P2) => x * x + y * y;
export const gf = ([x, y]: P2): P2 => [2 * x, 2 * y];
export const gg = ([x, y]: P2): P2 => [2 * x + y, x + 2 * y];
const W3 = Math.sqrt(3);
export const NEAR: P2[] = [[1, 1], [-1, -1]];
export const FAR: P2[] = [[W3, -W3], [-W3, W3]];
export const RMIN = Math.SQRT2;
export const RMAX = Math.sqrt(6);
// Kurve über die Hauptachsen u = (x+y)/√2, v = (x−y)/√2: 1,5u² + 0,5v² = 3
export const curve = (s: number): P2 => {
  const u = Math.SQRT2 * Math.cos(s);
  const v = Math.sqrt(6) * Math.sin(s);
  return [(u + v) / Math.SQRT2, (u - v) / Math.SQRT2];
};
const ok = (c: boolean, w: string) => {
  if (!c) throw new Error('ALG: ' + w);
};
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
for (const [ps, val, lam, r] of [[NEAR, 2, 2 / 3, RMIN], [FAR, 6, 2, RMAX]] as [P2[], number, number, number][])
  for (const p of ps) {
    ok(near(q(p), 3), 'auf E');
    ok(near(f(p), val) && near(Math.hypot(...p), r), 'Wert');
    ok([0, 1].every((i) => near(gf(p)[i], lam * gg(p)[i])), 'Lagrange');
  }
for (let i = 0; i < 400; i++) {
  const p = curve((i / 400) * 2 * Math.PI);
  ok(near(q(p), 3), 'Kurve');
  ok(f(p) >= 2 - 1e-9 && f(p) <= 6 + 1e-9, 'Min und Max');
  ok(near(q(p) - f(p) / 2, (p[0] + p[1]) ** 2 / 2), 'Ungleichung');
}
