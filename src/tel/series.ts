// Mathematik des Videos: Σ 3/(n(n+3)) = 11/6 als Teleskopreihe, exakt mit Brüchen (BigInt) nachgerechnet.
type Q = [bigint, bigint];
const b = (x: number) => BigInt(x);
const gcd = (x: bigint, y: bigint): bigint => (y === b(0) ? (x < b(0) ? -x : x) : gcd(y, x % y));
const q = (n: bigint, d: bigint): Q => { const g = gcd(n, d); return [n / g, d / g]; };
const add = (x: Q, y: Q): Q => q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const neg = (x: Q): Q => [-x[0], x[1]];
const eq = (x: Q, y: Q) => x[0] * y[1] === y[0] * x[1];
const ok = (c: boolean, m: string) => { if (!c) throw new Error('Mathematik: ' + m); };
const f = (n: number, d: number) => q(b(n), b(d));
export const SHIFT = 3;
export const ROWS = 8; // zuerst ausgeschriebene Zeilen
// Zerlegung für viele n
for (let n = 1; n <= 60; n++) ok(eq(f(3, n * (n + 3)), add(f(1, n), neg(f(1, n + 3)))), `Zerlegung n = ${n}`);
// Partialsumme = 1 + 1/2 + 1/3 − 1/(N+1) − 1/(N+2) − 1/(N+3) für N ≥ 3
let s: Q = f(0, 1);
for (let N = 1; N <= 60; N++) {
  s = add(s, f(3, N * (N + 3)));
  if (N < 3) continue;
  const c = [f(1, 1), f(1, 2), f(1, 3), neg(f(1, N + 1)), neg(f(1, N + 2)), neg(f(1, N + 3))].reduce(add);
  ok(eq(s, c), `Partialsumme N = ${N}`);
}
ok(eq(add(add(f(1, 1), f(1, 2)), f(1, 3)), f(11, 6)), '1 + 1/2 + 1/3 = 11/6');
ok(eq(add(add(f(6, 6), f(3, 6)), f(2, 6)), f(11, 6)) && eq(f(1, 2), f(3, 6)) && eq(f(1, 3), f(2, 6)), 'Sechstel');
let num = 0;
for (let n = 200000; n >= 1; n--) num += 3 / (n * (n + 3));
ok(Math.abs(num - 11 / 6) < 2e-5, 'Grenzwert numerisch');
