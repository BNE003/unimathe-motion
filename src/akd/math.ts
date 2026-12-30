// Zahlen der Aufgabe, beim Laden nachgerechnet.
export const f = (x: number) => x * x * Math.log(x);
export const f1 = (x: number) => x * (2 * Math.log(x) + 1);
export const f2 = (x: number) => 2 * Math.log(x) + 3;
export const XM = Math.exp(-0.5);
export const XW = Math.exp(-1.5);
const near = (a: number, b: number, eps: number, w: string) => {
  if (Math.abs(a - b) > eps) throw new Error('AKD: ' + w);
};
near(f(1), 0, 1e-12, 'Nullstelle');
near(f(1e-6), 0, 1e-9, 'Grenzwert 0');
near(Math.log(0.01) / 0.01 ** -2, f(0.01), 1e-12, 'Umschreiben');
near(0.3 ** -1 / (-2 * 0.3 ** -3), -(0.3 ** 2) / 2, 1e-12, 'Kürzen');
near(f(XM), -1 / (2 * Math.E), 1e-12, 'Tiefpunkt');
near(f(XW), -3 / (2 * Math.E ** 3), 1e-12, 'Wendepunkt');
near(XM, 0.607, 1e-3, 'x Tiefpunkt');
const h = 1e-5;
for (const x of [0.1, XW, 0.4, XM, 1, 1.3]) {
  near((f(x + h) - f(x - h)) / (2 * h), f1(x), 1e-7, 'f1');
  near((f1(x + h) - f1(x - h)) / (2 * h), f2(x), 1e-6, 'f2');
}
if (!(f1(0.3) < 0 && f1(0.9) > 0 && f2(0.1) < 0 && f2(0.5) > 0)) throw new Error('AKD: Vorzeichen');
