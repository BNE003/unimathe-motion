// Zahlen der Aufgabe, beim Laden nachgerechnet (Ableitungen gegen Differenzenquotienten).
export const f = (x: number, y: number) => (x * x + y * y) * Math.exp(-x);
export const fx = (x: number, y: number) => (2 * x - x * x - y * y) * Math.exp(-x);
export const fy = (x: number, y: number) => 2 * y * Math.exp(-x);
export const fxx = (x: number, y: number) => (2 - 4 * x + x * x + y * y) * Math.exp(-x);
export const fxy = (x: number, y: number) => -2 * y * Math.exp(-x);
export const fyy = (x: number, _y: number) => 2 * Math.exp(-x);
export const SADDLE = f(2, 0);
const near = (a: number, b: number, w: string, e = 1e-5) => {
  if (Math.abs(a - b) > e) throw new Error('AEX: ' + w);
};
const h = 1e-5;
const dx = (g: (x: number, y: number) => number, x: number, y: number) => (g(x + h, y) - g(x - h, y)) / (2 * h);
const dy = (g: (x: number, y: number) => number, x: number, y: number) => (g(x, y + h) - g(x, y - h)) / (2 * h);
for (const [x, y] of [[0.3, -0.7], [1.6, 1.1], [-0.5, 0.4], [2.7, -1.2]]) {
  near(dx(f, x, y), fx(x, y), 'fx');
  near(dy(f, x, y), fy(x, y), 'fy');
  near(dx(fx, x, y), fxx(x, y), 'fxx');
  near(dy(fx, x, y), fxy(x, y), 'fxy');
  near(dy(fy, x, y), fyy(x, y), 'fyy');
}
for (const x of [0, 2]) near(Math.abs(fx(x, 0)) + Math.abs(fy(x, 0)), 0, 'kritisch');
near(fxx(0, 0), 2, 'H(0,0)');
near(fxx(2, 0), -2 * Math.exp(-2), 'H(2,0) xx');
near(fyy(2, 0), 2 * Math.exp(-2), 'H(2,0) yy');
near(SADDLE, 4 * Math.exp(-2), 'Wert');
near(SADDLE, 0.54, 'gerundet', 0.005);
