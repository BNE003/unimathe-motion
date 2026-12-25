// Mathematik des Videos: (1+i)^100 = −2^50, exakt mit BigInt nachgerechnet.
export type Z = [bigint, bigint];
const mul = (p: Z, q: Z): Z => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]];
const pow = (z: Z, n: number): Z => {
  let r: Z = [BigInt(1), BigInt(0)];
  for (let i = 0; i < n; i++) r = mul(r, z);
  return r;
};
const b = (x: number) => BigInt(x);
const eq = (p: Z, x: bigint, y: bigint) => p[0] === x && p[1] === y;
export const EXP = 100;
export const HALF = 50;
export const TURNS = Math.floor(HALF / 4); // 12
export const REST = HALF % 4; // 2
// Werte i^0 … i^3
export const POW_TEX = ['1', 'i', '-1', '-i'];
const TWO50 = (() => { let r = b(1); for (let i = 0; i < 50; i++) r *= b(2); return r; })();
const ok = (c: boolean, m: string) => { if (!c) throw new Error('Mathematik: ' + m); };
ok(eq(pow([b(1), b(1)], 2), b(0), b(2)), '(1+i)² = 2i');
ok(eq(pow([b(0), b(2)], 50), -TWO50, b(0)), '(2i)^50 = −2^50');
ok(eq(pow([b(0), b(1)], 50), b(-1), b(0)), 'i^50 = −1');
ok(eq(pow([b(1), b(1)], 100), -TWO50, b(0)), '(1+i)^100 = −2^50');
[[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([x, y], k) => [k, k + 4, k + 8].forEach((n) => ok(eq(pow([b(0), b(1)], n), b(x), b(y)), `i^${n}`)));
ok(TURNS === 12 && REST === 2 && TURNS * 4 + REST === HALF, '50 = 12·4 + 2');
export const DECIMAL = (-TWO50).toString(); // −1125899906842624
ok(DECIMAL === '-1125899906842624', '2^50');
