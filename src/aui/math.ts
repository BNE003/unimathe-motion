// Zahlen der Aufgabe, beim Laden nachgerechnet.
export const fa = (x: number) => Math.log(x) / Math.sqrt(x);
export const fb = (x: number) => Math.log(1 + 1 / (x * x));
export const fc = (x: number) => 1 / Math.expm1(x);
export const gc = (x: number) => 1 / (Math.E * x);
export const Fa = (a: number) => -2 * Math.sqrt(a) * Math.log(a) - 4 + 4 * Math.sqrt(a); // Integral von a bis 1
export const Fb = (b: number) => b * Math.log1p(1 / (b * b)) - Math.log(2) + 2 * Math.atan(b) - Math.PI / 2; // von 1 bis b
export const Gc = (k: number) => (k * Math.LN10) / Math.E; // Minorante von 10^-k bis 1
const simpson = (f: (x: number) => number, a: number, b: number, n = 4000) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
const eq = (x: number, y: number, w: string, e = 1e-6) => {
  if (Math.abs(x - y) > e) throw new Error('AUI: ' + w);
};
eq(simpson(fa, 0.05, 1), Fa(0.05), 'a');
eq(Fa(1e-14), -4, 'Grenzwert a', 1e-4);
eq(simpson(fb, 1, 20), Fb(20), 'b');
eq(Fb(1e7), Math.PI / 2 - Math.log(2), 'Grenzwert b');
eq(Math.PI / 2 - Math.log(2), 0.88, 'gerundet', 0.005);
eq(simpson(gc, 0.01, 1, 40000), Gc(2), 'Minorante');
for (let x = 0.01; x <= 1; x += 0.01) {
  if (Math.expm1(x) > Math.E * x || fc(x) < gc(x)) throw new Error('AUI: Abschätzung c');
  const h = 1e-5;
  eq((fb(x + 1 + h) - fb(x + 1 - h)) / (2 * h), -2 / ((x + 1) * ((x + 1) ** 2 + 1)), 'Ableitung b', 1e-6);
  if (Math.log1p(x) > x) throw new Error('AUI: ln(1+t)');
}
