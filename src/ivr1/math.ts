// Mathematik von VR-V1 „Was ist ein Vektor?“. Alle Zahlen im Bild kommen von hier.
const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('VR-V1 Mathe: ' + msg);
};

export const V1 = [2, 1];
export const V2 = [1, 2];
export const SUM = V1.map((v, i) => v + V2[i]); // (3, 3)
export const V1x2 = V1.map((v) => 2 * v); // (4, 2)
export const R3 = [2, 1, 3];
export const R5 = [2, 1, 3, 1, 2];
export const R8 = [2, 1, 3, 1, 2, 3, 1, 2];
export const P = [2, 1]; // 2 + x
export const Q = [1, 2]; // 1 + 2x
export const PQ = P.map((v, i) => v + Q[i]); // 3 + 3x
export const M = [1, 2, 3, 4]; // (1 2; 3 4) zeilenweise

export const f = (x: number) => 1 + 0.5 * Math.sin(2 * Math.PI * x);
export const g = (x: number) => x;
export const fg = (x: number) => f(x) + g(x);
// Stellen x_i = i/N, i = 1 … N (enthält x = ¼ für N = 4, 8, 16, 64)
export const samples = (N: number) => Array.from({length: N}, (_, i) => (i + 1) / N);

check(SUM.join() === '3,3' && V1x2.join() === '4,2', 'v₁ + v₂ = (3, 3), 2·v₁ = (4, 2)');
check(P.join() === V1.join() && Q.join() === V2.join() && PQ.join() === '3,3', 'Polynome ↔ Balken von v₁, v₂');
check(Math.abs(f(0.25) - 1.5) < 1e-12 && g(0.25) === 0.25 && Math.abs(fg(0.25) - 1.75) < 1e-12, 'f(¼) = 1,5, g(¼) = 0,25, Summe 1,75');
for (const N of [4, 8, 16, 64]) check(samples(N).includes(0.25), `x = ¼ unter den ${N} Stellen`);
for (let x = 0; x <= 1; x += 0.01) {
  check(f(x) >= 0.5 - 1e-9 && f(x) <= 1.5 + 1e-9 && g(x) >= 0 && fg(x) >= 1 - 1e-9 && fg(x) <= 2 + 1e-9, 'Wertebereiche');
}
