// Zahlen der Aufgabe, beim Laden nachgerechnet: Summe (2x+3)^k / ((2k+1)·5^k)
export const X0 = -3 / 2;
export const RAD = 5 / 2;
export const LO = X0 - RAD;
export const HI = X0 + RAD;
export const a = (k: number) => Math.pow(2 / 5, k) / (2 * k + 1);
export const term = (x: number, k: number) => Math.pow((2 * x + 3) / 5, k) / (2 * k + 1);
export const right = (k: number) => 1 / (2 * k + 1);
export const minor = (k: number) => 1 / (3 * k);
// Teilsummen am linken Rand
export const LEFT: number[] = [];
for (let n = 0, s = 0; n < 15; n++) LEFT.push((s += term(LO, n)));
export const LIMIT = Math.PI / 4;
const ok = (c: boolean, w: string) => {
  if (!c) throw new Error('APR: ' + w);
};
const near = (p: number, q: number, e = 1e-9) => Math.abs(p - q) < e;
ok(LO === -4 && HI === 1, 'Enden');
for (const k of [0, 1, 4, 9]) {
  ok(near(a(k) / a(k + 1), (5 / 2) * ((2 * k + 3) / (2 * k + 1))), 'Quotient');
  ok(near(term(0.7, k), a(k) * Math.pow(0.7 - X0, k)), 'Umformung');
  ok(near(term(HI, k), right(k)), 'rechter Rand');
  ok(near(term(LO, k), Math.pow(-1, k) * right(k)), 'linker Rand');
}
ok(near(a(5000 / 50) / a(101), RAD, 0.05), 'Radius');
for (let k = 1; k < 200; k++) ok(right(k) >= minor(k) - 1e-15 && right(k) < right(k - 1), 'Minorante, monoton');
ok(LEFT.every((s, n) => (n % 2 ? s < LIMIT : s > LIMIT)), 'Leibniz');
