// Mathematik des Videos: T₄ von f(x) = e^{x²}·cos x um 0 und lim (f − 1 − x²/2)/x⁴ = 1/24.
// Exakt mit Brüchen gerechnet, zusätzlich numerisch gegengeprüft. Schlägt etwas fehl, bricht das Laden ab.

type Q = [number, number]; // Zähler, Nenner (gekürzt, Nenner > 0)
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const q = (n: number, d = 1): Q => {
  if (d < 0) (n = -n), (d = -d);
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
};
const add = (a: Q, b: Q) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const mul = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]);
const eq = (a: Q, b: Q) => a[0] === b[0] && a[1] === b[1];
const val = (a: Q) => a[0] / a[1];
const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));

const assert = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`Taylor-Assertion fehlgeschlagen: ${msg}`);
};

// Koeffizienten c[k] von x^k, abgeschnitten nach Grad N
const N = 8;
const zero = (): Q[] => Array.from({length: N + 1}, () => q(0));

// e^x = Σ x^k/k!
const expSeries = zero().map((_, k) => q(1, fact(k)));
// e^{x²}: jedes x durch x² ersetzen → Koeffizient von x^{2k} ist 1/k!
const expX2 = zero().map((_, j) => (j % 2 === 0 ? expSeries[j / 2] : q(0)));
// cos x = Σ (−1)^k x^{2k}/(2k)!
const cosSeries = zero().map((_, j) => (j % 2 === 0 ? q((j / 2) % 2 === 0 ? 1 : -1, fact(j)) : q(0)));

const prod = (a: Q[], b: Q[]) => {
  const c = zero();
  for (let i = 0; i <= N; i++) for (let j = 0; i + j <= N; j++) c[i + j] = add(c[i + j], mul(a[i], b[j]));
  return c;
};

// Faktorielle, die im Video ausgerechnet werden
assert(fact(2) === 2 && fact(3) === 6 && fact(4) === 24, '2! = 2, 3! = 6, 4! = 24');

// e^{x²} = 1 + x² + x⁴/2 + O(x⁶)   (aus (x²)²/2! = x⁴/2, (x²)³/3! = x⁶/6)
assert(eq(expX2[0], q(1)) && eq(expX2[2], q(1)) && eq(expX2[4], q(1, 2)) && eq(expX2[6], q(1, 6)), 'e^{x²}');
assert(eq(expX2[1], q(0)) && eq(expX2[3], q(0)) && eq(expX2[5], q(0)), 'e^{x²} nur gerade Potenzen');
// cos x = 1 − x²/2 + x⁴/24 + O(x⁶)
assert(eq(cosSeries[0], q(1)) && eq(cosSeries[2], q(-1, 2)) && eq(cosSeries[4], q(1, 24)) && eq(cosSeries[6], q(-1, 720)), 'cos x');
assert(eq(cosSeries[5], q(0)), 'cos x hat kein x⁵ → Rest O(x⁶)');

// Die Einzelprodukte aus dem Video
const A = {c0: q(1), c2: q(1), c4: q(1, 2)}; // 1 + x² + x⁴/2
const B = {c0: q(1), c2: q(-1, 2), c4: q(1, 24)}; // 1 − x²/2 + x⁴/24
export const PRODUCTS = {
  deg0: [mul(A.c0, B.c0)], // 1·1
  deg2: [mul(A.c2, B.c0), mul(A.c0, B.c2)], // x²·1, 1·(−x²/2)
  deg4: [mul(A.c0, B.c4), mul(A.c2, B.c2), mul(A.c4, B.c0)], // 1·x⁴/24, x²·(−x²/2), x⁴/2·1
  deg6Example: mul(A.c4, B.c2), // x⁴/2 · (−x²/2) = −x⁶/4
};
assert(eq(PRODUCTS.deg0[0], q(1)), '1·1 = 1');
assert(eq(PRODUCTS.deg2[0], q(1)) && eq(PRODUCTS.deg2[1], q(-1, 2)), 'x²·1, 1·(−x²/2)');
assert(eq(add(PRODUCTS.deg2[0], PRODUCTS.deg2[1]), q(1, 2)), 'x² − x²/2 = x²/2');
assert(eq(PRODUCTS.deg4[0], q(1, 24)) && eq(PRODUCTS.deg4[1], q(-1, 2)) && eq(PRODUCTS.deg4[2], q(1, 2)), 'Produkte 4. Grades');
assert(eq(add(PRODUCTS.deg4[1], PRODUCTS.deg4[2]), q(0)), '−x⁴/2 + x⁴/2 = 0');
assert(eq(PRODUCTS.deg4.reduce(add, q(0)), q(1, 24)), 'x⁴/24 − x⁴/2 + x⁴/2 = x⁴/24');
assert(eq(PRODUCTS.deg6Example, q(-1, 4)), 'x⁴/2 · (−x²/2) = −x⁶/4');

// Gesamtprodukt der vollen Reihen: T₄ = 1 + x²/2 + x⁴/24, Rest beginnt bei x⁶ (kein x⁵)
const f = prod(expX2, cosSeries);
export const T4: Q[] = [q(1), q(0), q(1, 2), q(0), q(1, 24)];
for (let k = 0; k <= 4; k++) assert(eq(f[k], T4[k]), `T₄-Koeffizient x^${k}`);
assert(eq(f[5], q(0)), 'kein x⁵ → Rest ist O(x⁶)');
// Abschneiden vor dem Multiplizieren ändert T₄ nicht (nur Terme bis Grad 4 tragen bei)
const trunc = (a: Q[]) => a.map((c, k) => (k <= 4 ? c : q(0)));
const ft = prod(trunc(expX2), trunc(cosSeries));
for (let k = 0; k <= 4; k++) assert(eq(ft[k], T4[k]), `abgeschnitten x^${k}`);

// Numerisch: f, T₄, f′ und der Grenzwert
const fx = (x: number) => Math.exp(x * x) * Math.cos(x);
const t4 = (x: number) => 1 + (x * x) / 2 + x ** 4 / 24;
for (const x of [0.05, 0.1, 0.2]) {
  const r = (fx(x) - t4(x)) / x ** 6; // Rest / x⁶ ≈ Koeffizient von x⁶
  assert(Math.abs(r - val(f[6])) < 0.05, `Rest O(x⁶) bei x = ${x}: ${r}`);
}
// erste Ableitung im Hook: f′(x) = e^{x²}(2x·cos x − sin x)
const fp = (x: number) => Math.exp(x * x) * (2 * x * Math.cos(x) - Math.sin(x));
for (const x of [-1.3, -0.4, 0.3, 0.9, 1.7]) {
  const h = 1e-5;
  const d = (fx(x + h) - fx(x - h)) / (2 * h);
  assert(Math.abs(d - fp(x)) < 1e-6 * Math.max(1, Math.abs(d)), `f′ bei ${x}`);
}
// Grenzwert: (f − 1 − x²/2)/x⁴ → 1/24
for (const x of [0.02, 0.05]) {
  const g = (fx(x) - 1 - (x * x) / 2) / x ** 4;
  assert(Math.abs(g - 1 / 24) < 0.0002, `Grenzwert bei x = ${x}: ${g}`);
}
// Zähler nach Einsetzen: (1 + x²/2 + x⁴/24 + R) − 1 − x²/2 = x⁴/24 + R
assert(eq(add(T4[0], q(-1)), q(0)) && eq(add(T4[2], q(-1, 2)), q(0)), '1 − 1 = 0, x²/2 − x²/2 = 0');
export const LIMIT = q(1, 24);
assert(eq(LIMIT, T4[4]), 'Grenzwert = Koeffizient von x⁴');

export const TAYLOR_OK = true;
