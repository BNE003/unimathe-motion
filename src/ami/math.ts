// Gebiete und Integrale der Aufgabe, beim Laden nachgerechnet.
export const RESULT = Math.sin(1) / 3;
const near = (a: number, b: number, eps: number, w: string) => {
  if (!(Math.abs(a - b) < eps)) throw new Error(`AMI: ${w} (${a} statt ${b})`);
};
const mid = (g: (x: number) => number, a: number, b: number, n = 400) => {
  let s = 0;
  for (let i = 0; i < n; i++) s += g(a + ((b - a) * (i + 0.5)) / n);
  return (s * (b - a)) / n;
};
near(mid((x) => mid((y) => Math.cos(y ** 3), Math.sqrt(x), 1), 0, 1), RESULT, 1e-3, 'a) alte Reihenfolge');
near(mid((y) => mid(() => Math.cos(y ** 3), 0, y * y, 4), 0, 1), RESULT, 1e-4, 'a) neue Reihenfolge');
near(RESULT, 0.28, 5e-3, 'a) gerundet');
near(mid((y) => y * y, 0, 1), 1 / 3, 1e-4, 'a) Fläche');
for (const y of [0.3, 0.6, 0.9]) near((Math.sin((y + 1e-5) ** 3) - Math.sin((y - 1e-5) ** 3)) / 6e-5, y * y * Math.cos(y ** 3), 1e-6, 'a) Stammfunktion');
const g = (x: number, y: number) => 1 + x + 3 * x * y * y;
near(
  mid((x) => mid((y) => g(x, y), x, 2 - x), 0, 1),
  mid((y) => mid((x) => g(x, y), 0, y), 0, 1) + mid((y) => mid((x) => g(x, y), 0, 2 - y), 1, 2),
  1e-3,
  'b) Reihenfolge',
);
near(mid((x) => 2 - 2 * x, 0, 1), 1, 1e-9, 'b) Fläche vorher');
near(mid((y) => y, 0, 1), 0.5, 1e-9, 'b) Fläche unten');
near(mid((y) => 2 - y, 1, 2), 0.5, 1e-9, 'b) Fläche oben');
