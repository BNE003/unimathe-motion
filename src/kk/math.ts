// Mathematik des Videos „Welches Konvergenzkriterium?“, exakt (BigInt-Brüche) oder numerisch nachgerechnet.
type Q = [bigint, bigint];
const b = (x: number) => BigInt(x);
const q = (n: number, d: number): Q => [b(n), b(d)];
const mul = (x: Q, y: Q): Q => [x[0] * y[0], x[1] * y[1]];
const eq = (x: Q, y: Q) => x[0] * y[1] === y[0] * x[1];
const le = (x: Q, y: Q) => x[0] * y[1] <= y[0] * x[1]; // Nenner positiv
const lt = (x: Q, y: Q) => x[0] * y[1] < y[0] * x[1];
const ok = (c: boolean, m: string) => { if (!c) throw new Error('Mathematik: ' + m); };
const near = (x: number, y: number, e = 1e-6) => Math.abs(x - y) < e;

export const aFrac = (n: number) => (2 * n + 1) / (3 * n + 2); // Beispiel 1: Σ (2n+1)/(3n+2)
export const aPoly = (n: number) => (2 * n + 1) / (n ** 3 + 1); // Beispiel 4
export const bPoly = (n: number) => 3 / n ** 2;

// 1. Keine Nullfolge: (2n+1)/(3n+2) = (2+1/n)/(3+2/n) → 2/3 ≠ 0
ok(near(aFrac(1e9), 2 / 3), 'Grenzwert 2/3');
for (let n = 1; n <= 50; n++) {
  ok(near(aFrac(n), (2 + 1 / n) / (3 + 2 / n), 1e-12), 'durch n geteilt');
  ok(lt(q(2 * n + 1, 3 * n + 2), q(2, 3)) && lt(q(2 * n + 1, 3 * n + 2), q(2 * n + 3, 3 * n + 5)), 'Balken steigen und bleiben unter 2/3');
}
// Harmonische Reihe: Partialsummen wachsen, gerundet auf zwei Stellen
let h = 0;
const H: Record<number, number> = {};
for (let n = 1; n <= 1e6; n++) { h += 1 / n; if (n === 10 || n === 1000 || n === 1e6) H[n] = h; }
export const HARM: [string, number][] = [['10', 2.93], ['1000', 7.49], ['10^6', 14.39]];
ok(near(H[10], 2.93, 0.005) && near(H[1000], 7.49, 0.005) && near(H[1e6], 14.39, 0.005), 'Partialsummen');
for (let k = 1; k <= 12; k++) { let s = 0; for (let n = 2 ** (k - 1) + 1; n <= 2 ** k; n++) s += 1 / n; ok(s >= 0.5, 'harmonische Blöcke ≥ 1/2'); }

// 2. Quotientenkriterium: (3^{n+1}/(n+1)!)·(n!/3^n) = 3/(n+1) → 0
let p = b(1);
let f = b(1);
for (let n = 1; n <= 40; n++) {
  p *= b(3);
  f *= b(n);
  const p1 = p * b(3);
  const f1 = f * b(n + 1);
  ok(eq(mul([p1, f1], [f, p]), q(3, n + 1)), `Quotient n = ${n}`);
}
ok(3 / (1e9 + 1) < 1e-8, 'Grenzwert 0');

// 3. Wurzelkriterium: n-te Wurzel aus ((2n+1)/(3n+2))^n = (2n+1)/(3n+2), Basis positiv
for (let n = 1; n <= 60; n++) ok(near(Math.pow(Math.pow(aFrac(n), n), 1 / n), aFrac(n), 1e-9), 'Wurzel');

// L = 1 sagt nichts: Σ 1/n divergiert, Σ 1/n² konvergiert, beide mit Quotient → 1
for (const e of [1, 2]) ok(near(Math.pow(1e8 / (1e8 + 1), e), 1), 'Quotient → 1');

// 4. Leibniz: 1/(n+1) < 1/n und 1/n → 0
for (let n = 1; n <= 60; n++) ok(lt(q(1, n + 1), q(1, n)), 'monoton');
let al = 0;
for (let n = 1; n <= 200000; n++) al += (n % 2 ? 1 : -1) / n;
ok(near(al, Math.log(2), 1e-5), 'alternierende Reihe konvergiert (ln 2)');

// 5. Majorante: 0 ≤ (2n+1)/(n³+1) ≤ 3n/n³ = 3/n²; führende Potenzen: Quotient mit 2/n² → 1
for (let n = 1; n <= 200; n++) {
  ok(2 * n + 1 <= 3 * n && n ** 3 + 1 >= n ** 3, 'Abschätzung Zähler/Nenner');
  ok(le(q(2 * n + 1, n ** 3 + 1), q(3 * n, n ** 3)) && eq(q(3 * n, n ** 3), q(3, n ** 2)), 'Majorante');
}
ok(near(aPoly(1e6) / (2 / 1e12), 1, 1e-5), 'asymptotisch 2/n²');
