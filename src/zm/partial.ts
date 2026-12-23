// Mathematik des Videos: ∫ (3x+5)/(x²+3x+2) dx mit der Zuhaltemethode.
// Ganzzahlig bzw. exakt gerechnet, zusätzlich numerisch gegengeprüft. Schlägt etwas fehl, bricht das Laden ab.

const assert = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`ZM-Assertion fehlgeschlagen: ${msg}`);
};

type Poly = number[]; // p[k] = Koeffizient von x^k
const mul = (a: Poly, b: Poly): Poly => {
  const out: Poly = Array(a.length + b.length - 1).fill(0);
  a.forEach((u, i) => b.forEach((v, j) => (out[i + j] += u * v)));
  return out;
};
const add = (a: Poly, b: Poly): Poly => Array.from({length: Math.max(a.length, b.length)}, (_, k) => (a[k] ?? 0) + (b[k] ?? 0));
const scale = (c: number, a: Poly): Poly => a.map((v) => c * v);
const same = (a: Poly, b: Poly) => add(a, scale(-1, b)).every((v) => v === 0);
const at = (p: Poly, x: number) => p.reduceRight((s, c) => s * x + c, 0);

export const NUM: Poly = [5, 3]; // 3x + 5
export const DEN: Poly = [2, 3, 1]; // x² + 3x + 2
export const L1: Poly = [1, 1]; // x + 1 (blau, A)
export const L2: Poly = [2, 1]; // x + 2 (gelb, B)

// Szene 2: 1 · 2 = 2, 1 + 2 = 3, (x+1)(x+2) = x² + 3x + 2
assert(1 * 2 === DEN[0] && 1 + 2 === DEN[1], 'Produkt 2, Summe 3');
assert(same(mul(L1, L2), DEN), 'Faktorisierung');

// Szene 4 und 5: nur der Rest nach dem Zuhalten wird ausgewertet
assert(at(L1, -1) === 0 && at(L2, -2) === 0, 'Nullstellen −1 und −2');
assert(3 * -1 === -3 && at(NUM, -1) === 2 && at(L2, -1) === 1, 'A: (−3+5)/(−1+2) = 2/1');
assert(3 * -2 === -6 && at(NUM, -2) === -1 && at(L1, -2) === -1, 'B: (−6+5)/(−2+1) = (−1)/(−1)');
export const COEF_A = at(NUM, -1) / at(L2, -1);
export const COEF_B = at(NUM, -2) / at(L1, -2);
assert(COEF_A === 2 && COEF_B === 1, 'A = 2, B = 1');

// Ansatz: 3x+5 = A(x+2) + B(x+1) als Polynomgleichung; Hook: A+B = 3, 2A+B = 5
assert(same(NUM, add(scale(COEF_A, L2), scale(COEF_B, L1))), 'Zähler stimmt überein');
assert(COEF_A + COEF_B === 3 && 2 * COEF_A + COEF_B === 5, 'Gleichungssystem im Hook');
// Koeffizienten von A(x+2) + B(x+1) sind für alle A, B: x-Glied A+B, Konstante 2A+B
for (const [a, b] of [[1, 0], [0, 1], [3, -7]]) assert(same(add(scale(a, L2), scale(b, L1)), [2 * a + b, a + b]), 'Koeffizientenvergleich');

// Probe durch Ableiten: F′ = 2/(x+1) + 1/(x+2). Auf gemeinsamem Nenner exakt (3x+5)/(x²+3x+2)
assert(same(add(scale(2, L2), scale(1, L1)), NUM), 'F′ = Integrand (exakt)');

// Numerisch auf allen drei Teilintervallen (auch links der Polstellen, dort zählen die Betragsstriche)
const f = (x: number) => at(NUM, x) / at(DEN, x);
const F = (x: number) => 2 * Math.log(Math.abs(x + 1)) + Math.log(Math.abs(x + 2));
const simpson = (g: (x: number) => number, a: number, b: number, n = 4000) => {
  const h = (b - a) / n;
  let s = g(a) + g(b);
  for (let i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
for (const [a, b] of [[0, 3], [-0.5, 1], [-1.8, -1.2], [-6, -2.5]]) assert(Math.abs(simpson(f, a, b) - (F(b) - F(a))) < 1e-8, `Stammfunktion auf [${a}, ${b}]`);

export const ZM_OK = true;
