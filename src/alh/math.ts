// Funktion der Aufgabe und Kontrolle der Grenzwerte, beim Laden nachgerechnet.
export const f = (x: number) => (Math.abs(x) < 1e-9 ? 1 : x / Math.expm1(x));
export const SLOPE = -0.5;
export const secant = (h: number) => (Math.abs(h) < 1e-4 ? SLOPE : (f(h) - 1) / h);
const near = (a: number, b: number, eps: number, w: string) => {
  if (!(Math.abs(a - b) < eps)) throw new Error(`ALH: ${w} (${a} statt ${b})`);
};
for (const s of [1, -1]) {
  const h = s * 1e-3;
  near(f(h), 1, 1e-3, 'Grenzwert in 0');
  near((f(h) - 1) / h, SLOPE, 1e-3, 'Ableitung in 0');
  near((1 - Math.exp(h)) / (Math.expm1(h) + h * Math.exp(h)), SLOPE, 1e-3, 'erste Runde');
  near(-Math.exp(h) / (2 * Math.exp(h) + h * Math.exp(h)), SLOPE, 1e-3, 'zweite Runde');
}
for (const x of [-3, -0.7, 0.4, 2]) {
  near((f(x) - 1) / x, (x - Math.exp(x) + 1) / (x * Math.expm1(x)), 1e-9, 'Doppelbruch');
  const e = 1e-6;
  const d = (g: (y: number) => number) => (g(x + e) - g(x - e)) / (2 * e);
  near(d((y) => y - Math.exp(y) + 1), 1 - Math.exp(x), 1e-5, 'Zähler abgeleitet');
  near(d((y) => y * Math.expm1(y)), Math.expm1(x) + x * Math.exp(x), 1e-5, 'Nenner abgeleitet');
  near(d((y) => Math.expm1(y) + y * Math.exp(y)), 2 * Math.exp(x) + x * Math.exp(x), 1e-4, 'Nenner zweimal abgeleitet');
}
near(f(40), 0, 1e-9, 'rechtes Ende');
near(f(-10), 10.0005, 1e-4, 'f(-10)');
near(Math.expm1(-10), -0.99995, 1e-5, 'Nenner bei -10');
