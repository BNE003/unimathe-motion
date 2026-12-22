// Mathematik des Videos: ∫ x³·e^{2x} dx mit der DI-Tabelle.
// Exakt mit Brüchen gerechnet, zusätzlich numerisch gegengeprüft. Schlägt etwas fehl, bricht das Laden ab.

export type Q = [number, number]; // Zähler, Nenner (gekürzt, Nenner > 0)
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const q = (n: number, d = 1): Q => {
  if (d < 0) (n = -n), (d = -d);
  const g = gcd(n, d) || 1;
  return [n / g || 0, d / g];
};
const add = (a: Q, b: Q) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const mul = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]);
const eq = (a: Q, b: Q) => a[0] === b[0] && a[1] === b[1];
const val = (a: Q) => a[0] / a[1];

const assert = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`DI-Assertion fehlgeschlagen: ${msg}`);
};

type Mono = {c: Q; n: number}; // c·x^n
const diff = (m: Mono): Mono => (m.n === 0 ? {c: q(0), n: 0} : {c: mul(m.c, q(m.n)), n: m.n - 1});

// Tabelle: D = Ableitungen von x³ bis 0, I = Koeffizient von e^{2x} (jede Integration · ½), Vorzeichen im Wechsel
export type DIRow = {sign: 1 | -1; d: Mono; i: Q};
export const TABLE: DIRow[] = [{sign: 1, d: {c: q(1), n: 3}, i: q(1)}];
while (TABLE[TABLE.length - 1].d.c[0] !== 0) {
  const p = TABLE[TABLE.length - 1];
  TABLE.push({sign: p.sign === 1 ? -1 : 1, d: diff(p.d), i: mul(p.i, q(1, 2))});
}

// Tabelle genau wie im Video: x³, 3x², 6x, 6, 0 | 1, ½, ¼, ⅛, 1/16 | + − + − +
const D: [number, number][] = [[1, 3], [3, 2], [6, 1], [6, 0], [0, 0]];
assert(TABLE.length === 5, 'fünf Zeilen');
TABLE.forEach((r, k) => {
  assert(eq(r.d.c, q(D[k][0])) && r.d.n === D[k][1], `D-Spalte, Zeile ${k + 1}`);
  assert(eq(r.i, q(1, 2 ** k)), `I-Spalte, Zeile ${k + 1}`);
  assert(r.sign === (k % 2 === 0 ? 1 : -1), `Vorzeichen, Zeile ${k + 1}`);
});

// Pfeile: D in Zeile k mal I in Zeile k + 1, Vorzeichen aus Zeile k
export const ARROWS = [0, 1, 2, 3].map((k) => ({
  from: k,
  to: k + 1,
  term: {c: mul(q(TABLE[k].sign), mul(TABLE[k].d.c, TABLE[k + 1].i)), n: TABLE[k].d.n} as Mono,
}));
// ungekürzt: 1/2, −3/4, 6/8, −6/16; gekürzt: 1/2, −3/4, 3/4, −3/8
const RAW: [number, number][] = [[1, 2], [-3, 4], [6, 8], [-6, 16]];
export const RESULT: Q[] = [q(1, 2), q(-3, 4), q(3, 4), q(-3, 8)];
ARROWS.forEach((a, k) => {
  assert(eq(a.term.c, q(...RAW[k])) && eq(a.term.c, RESULT[k]), `Pfeil ${k + 1}: Koeffizient`);
  assert(a.term.n === 3 - k, `Pfeil ${k + 1}: Potenz x^${3 - k}`);
});

// Probe durch Ableiten: (e^{2x}·p)′ = e^{2x}·(2p + p′) muss exakt x³·e^{2x} sein
const p: Q[] = [RESULT[3], RESULT[2], RESULT[1], RESULT[0]]; // p[k] = Koeffizient von x^k
const dF = p.map((c, k) => add(mul(q(2), c), k < 3 ? mul(q(k + 1), p[k + 1]) : q(0)));
assert(eq(dF[3], q(1)) && [0, 1, 2].every((k) => eq(dF[k], q(0))), 'F′(x) = x³·e^{2x}');

// Numerisch: Simpson gegen F(b) − F(a)
const simpson = (f: (x: number) => number, a: number, b: number, n = 2000) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
const F = (x: number) => Math.exp(2 * x) * p.reduce((s, c, k) => s + val(c) * x ** k, 0);
const near = (a: number, b: number) => Math.abs(a - b) < 1e-8 * Math.max(1, Math.abs(b));
for (const [a, b] of [[0, 1], [-1, 0.5], [0.3, 2]]) {
  assert(near(simpson((x) => x ** 3 * Math.exp(2 * x), a, b), F(b) - F(a)), `Stammfunktion auf [${a}, ${b}]`);
  // Hook, die drei klassischen Zeilen: ∫ u·v′ = u·v − ∫ u′·v
  for (let k = 0; k < 3; k++) {
    const d = (x: number, j: number) => val(TABLE[j].d.c) * x ** TABLE[j].d.n;
    const i = (x: number, j: number) => val(TABLE[j].i) * Math.exp(2 * x);
    const lhs = simpson((x) => d(x, k) * i(x, k), a, b);
    const uv = d(b, k) * i(b, k + 1) - d(a, k) * i(a, k + 1);
    assert(near(uv - simpson((x) => d(x, k + 1) * i(x, k + 1), a, b), lhs), `klassische Zeile ${k + 1}`);
  }
}

export const DI_OK = true;
