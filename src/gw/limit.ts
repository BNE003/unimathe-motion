// Mathematik des Klausurvideos „Grenzwert √(n² + 6n) − n“. Alle Zahlen im Video kommen von hier; Assertions beim Laden.

export const root = (n: number) => Math.sqrt(n * n + 6 * n);
export const gap = (n: number) => root(n) - n;

// Werte der Zahlengerade (n, Wurzel, Abstand, gesprochene Rundung)
export const STEPS: {n: number; label: string}[] = [
  {n: 10, label: '2{,}65'},
  {n: 100, label: '2{,}96'},
  {n: 1000, label: '2{,}996'},
];
const fmt = (x: number, d: number) => x.toFixed(d).replace('.', ',');
export const rootLabel = (n: number, d = 2) => fmt(root(n), d);

const assert = (c: boolean, msg: string) => {
  if (!c) throw new Error(`limit.ts: ${msg}`);
};
const close = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));

// jede Umformung der Rechenzeile, für viele n
for (const n of [1, 2, 3, 7, 10, 55, 100, 1000, 12345]) {
  const a = root(n);
  const s0 = a - n;
  const s1 = ((a - n) * (a + n)) / (a + n); // erweitert
  const s2 = (a * a - n * n) / (a + n); // dritte binomische Formel
  const s3 = (n * n + 6 * n - n * n) / (a + n);
  const s4 = (6 * n) / (a + n);
  const s5 = (6 * n) / (Math.sqrt(n * n * (1 + 6 / n)) + n); // n² ausgeklammert
  const s6 = (6 * n) / (n * Math.sqrt(1 + 6 / n) + n); // √(n²) = n, da n > 0
  const s7 = (6 * n) / (n * (Math.sqrt(1 + 6 / n) + 1)); // n ausgeklammert
  const s8 = 6 / (Math.sqrt(1 + 6 / n) + 1); // gekürzt
  [s1, s2, s3, s4, s5, s6, s7, s8].forEach((s, i) => assert(close(s, s0, 1e-9), `Schritt ${i + 1} bei n=${n}`));
  assert(s0 < 3, `Abstand < 3 bei n=${n}`);
  assert(close((n + 3) ** 2, n * n + 6 * n + 9), '(n+3)²');
}
// monoton steigend
for (let n = 1; n < 2000; n++) assert(gap(n + 1) > gap(n), `monoton bei ${n}`);
// Rundungen, die gesprochen werden
assert(fmt(gap(10), 2) === '2,65', 'n=10');
assert(fmt(gap(100), 2) === '2,96', 'n=100');
assert(fmt(gap(1000), 3) === '2,996', 'n=1000');
assert(fmt(root(10), 2) === '12,65', '√160');
// Grenzwert
assert(Math.abs(gap(1e7) - 3) < 1e-6, 'Grenzwert 3');
assert(6 / (Math.sqrt(1) + 1) === 3, '6/2');
// Beispiele zu ∞ − ∞
for (const n of [1, 10, 100]) {
  assert(n + 5 - n === 5, '(n+5) − n');
  assert(n * n - n === n * (n - 1), 'n² − n = n(n−1)');
}
