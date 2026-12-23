// Mathematik des Videos: f(x) = xⁿ / (xⁿ + (1−x)ⁿ) auf [0,1], ∫₀¹ f = 1/2 für jedes n > 0.
// Kurven, Flächen, Strecken und Zahlen im Video kommen alle aus dieser Datei.

export const N0 = 5;
export const f = (x: number, n: number = N0): number => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  return 1 / (1 + Math.pow((1 - x) / x, n)); // gleichwertig, läuft auch bei n = 100 nicht unter
};
// Umkehrfunktion: f(x) = y
export const fInv = (y: number, n: number = N0): number => {
  if (y <= 0) return 0;
  if (y >= 1) return 1;
  return 1 / (1 + Math.pow((1 - y) / y, 1 / n));
};

// Stützstellen: gleichmäßig in x und zusätzlich gleichmäßig in y. So ist die Kurve auch im steilen Teil dicht besetzt.
export const samples = (n: number = N0): number[] => {
  const xs: number[] = [];
  for (let i = 0; i <= 160; i++) xs.push(i / 160);
  for (let i = 1; i < 160; i++) xs.push(fInv(i / 160, n));
  return xs.sort((a, b) => a - b);
};

export const EXPONENTS = [5, 10, 25, 50, 100];
export const STOPS = [0.4, 0.5, 0.6]; // Haltepunkte der Hilfslinie
const de = (v: number, d: number) => v.toFixed(d).replace('.', '{,}');
// gerundete Werte: 0,116 und 0,884, in der Mitte 0,5
export const show3 = (v: number) => (Math.abs(v - 0.5) < 1e-9 ? de(v, 1) : de(v, 3));

/* ---------- Prüfungen ---------- */

const ok = (c: boolean, msg: string) => {
  if (!c) throw new Error('symmetry.ts: ' + msg);
};
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;
// Vergleich mit der Formel aus der Aufgabe
for (let i = 1; i < 100; i++) {
  const x = i / 100;
  ok(near(f(x), x ** 5 / (x ** 5 + (1 - x) ** 5), 1e-12), `Formel bei ${x}`);
  ok(near(f(1 - x), (1 - x) ** 5 / ((1 - x) ** 5 + x ** 5), 1e-12), `gespiegelt bei ${x}`);
  EXPONENTS.forEach((n) => {
    ok(near(f(x, n) + f(1 - x, n), 1, 1e-12), `Summe bei ${x}, n = ${n}`);
    ok(near(f(fInv(x, n), n), x, 1e-9), `Umkehrfunktion bei ${x}, n = ${n}`);
  });
}
EXPONENTS.forEach((n) => {
  ok(f(0, n) === 0 && near(f(0.5, n), 0.5) && f(1, n) === 1, `Randwerte n = ${n}`);
  // Trapezregel über genau die Stützstellen, die auch gezeichnet werden: Fläche der gezeichneten Figur
  const xs = samples(n);
  let s = 0;
  let step = 0;
  for (let i = 1; i < xs.length; i++) {
    s += ((f(xs[i], n) + f(xs[i - 1], n)) / 2) * (xs[i] - xs[i - 1]);
    step = Math.max(step, f(xs[i], n) - f(xs[i - 1], n));
  }
  ok(near(s, 0.5, 1e-6), `Fläche der gezeichneten Kurve n = ${n}: ${s}`);
  ok(step < 0.0101, `Stützstellen zu grob n = ${n}: ${step}`);
  // Simpson, unabhängig von den Stützstellen
  const m = 20000;
  let q = f(0, n) + f(1, n);
  for (let i = 1; i < m; i++) q += (i % 2 ? 4 : 2) * f(i / m, n);
  ok(near(q / (3 * m), 0.5, 1e-10), `Integral n = ${n}`);
});
ok(show3(f(0.4)) === '0{,}116' && show3(f(0.6)) === '0{,}884' && show3(f(0.5)) === '0{,}5', 'gerundete Werte');
ok(116 + 884 === 1000, 'gerundete Summe');
