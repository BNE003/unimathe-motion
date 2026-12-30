// Zahlen der Aufgabe, beim Laden nachgerechnet.
export const f = (x: number) => 5 - 6 / x;
const ok = (c: boolean, w: string) => {
  if (!c) throw new Error('AFO: ' + w);
};
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;
export const SEQ = [4];
for (let i = 0; i < 9; i++) SEQ.push(f(SEQ[i]));
ok(near(SEQ[1], 3.5) && near(SEQ[2], 3.29, 0.005), 'a2, a3');
ok(near(f(2), 2) && near(f(3), 3), 'Fixpunkte');
ok(near(f(4), 3.5) && near(f(3), 3), 'Schranken im Schritt');
for (let i = 0; i < 9; i++) {
  const a = SEQ[i];
  ok(a >= 3 && a <= 4 && SEQ[i + 1] < a, 'Schranke und Monotonie');
  ok(near(SEQ[i + 1] - a, (-(a - 2) * (a - 3)) / a) && near(SEQ[i + 1] - a, -(a * a - 5 * a + 6) / a), 'Differenz');
}
