// Mathematik des Klausurvideos „∫ e^{2x} cos x dx“ (partielle Integration, zweimal).
// Jede Zeile der Rechnung wird hier numerisch geprüft; die Assertions laufen beim Laden des Videos.
//
//   u = e^{2x}, v' = cos x  →  u' = 2e^{2x}, v = sin x
//   I = e^{2x} sin x − 2∫e^{2x} sin x dx
//   u = e^{2x}, v' = sin x  →  u' = 2e^{2x}, v = −cos x
//   ∫e^{2x} sin x dx = −e^{2x} cos x + 2∫e^{2x} cos x dx = −e^{2x} cos x + 2I
//   I = e^{2x} sin x − 2(−e^{2x} cos x + 2I) = e^{2x} sin x + 2e^{2x} cos x − 4I
//   5I = e^{2x}(2cos x + sin x)  →  F(x) = e^{2x}/5 · (2cos x + sin x) + C
//   F'(x) = e^{2x}/5 · (4cos x + 2sin x − 2sin x + cos x) = e^{2x} cos x

const E = (x: number) => Math.exp(2 * x);
export const f = (x: number) => E(x) * Math.cos(x);
const g = (x: number) => E(x) * Math.sin(x); // Integrand des zweiten Integrals
export const F = (x: number) => (E(x) / 5) * (2 * Math.cos(x) + Math.sin(x));

// bestimmtes Integral (Simpson) von a bis b
const simpson = (h: (x: number) => number, a: number, b: number, n = 2000) => {
  const d = (b - a) / n;
  let s = h(a) + h(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * h(a + i * d);
  return (s * d) / 3;
};
const close = (p: number, q: number, what: string, tol = 1e-7) => {
  if (Math.abs(p - q) > tol * Math.max(1, Math.abs(p), Math.abs(q))) throw new Error(`Integral-Video: ${what} stimmt nicht (${p} ≠ ${q})`);
};

const XS = [-2, -0.7, 0, 0.4, 1, 1.9, 3];
const A0 = -1; // untere Grenze für die bestimmten Integrale
XS.forEach((b) => {
  const I = simpson(f, A0, b);
  const J = simpson(g, A0, b);
  const at = (h: (x: number) => number) => h(b) - h(A0); // [h]_{A0}^{b}
  // erste partielle Integration
  close(I, at((x) => E(x) * Math.sin(x)) - 2 * J, `1. partielle Integration bei x = ${b}`);
  // zweite partielle Integration: v = −cos x
  close(J, at((x) => -E(x) * Math.cos(x)) + 2 * I, `2. partielle Integration bei x = ${b}`);
  // eingesetzt und ausmultipliziert: I = [e sin] + 2[e cos] − 4I
  close(I, at((x) => E(x) * Math.sin(x)) + 2 * at((x) => E(x) * Math.cos(x)) - 4 * I, `eingesetzte Gleichung bei x = ${b}`);
  // aufgelöst: 5I = [e(2cos + sin)]
  close(5 * I, at((x) => E(x) * (2 * Math.cos(x) + Math.sin(x))), `5I bei x = ${b}`);
  close(I, at(F), `Stammfunktion bei x = ${b}`);
  // Probe: F' = f (Differenzenquotient) und die ausgeschriebene Ableitung
  const hh = 1e-5;
  close((F(b + hh) - F(b - hh)) / (2 * hh), f(b), `F' = f bei x = ${b}`, 1e-6);
  const Fp = ((2 * E(b)) / 5) * (2 * Math.cos(b) + Math.sin(b)) + (E(b) / 5) * (-2 * Math.sin(b) + Math.cos(b));
  close(Fp, f(b), `Produktregel der Probe bei x = ${b}`);
  close((E(b) / 5) * (4 * Math.cos(b) + 2 * Math.sin(b) - 2 * Math.sin(b) + Math.cos(b)), f(b), `Probe zusammengefasst bei x = ${b}`);
});
// Ableitungen der gewählten Teile
[0.3, 1.2, -0.8].forEach((x) => {
  const hh = 1e-5;
  close((E(x + hh) - E(x - hh)) / (2 * hh), 2 * E(x), "u' = 2e^{2x}", 1e-6);
  close((Math.sin(x + hh) - Math.sin(x - hh)) / (2 * hh), Math.cos(x), "(sin)' = cos", 1e-6);
  close((-Math.cos(x + hh) + Math.cos(x - hh)) / (2 * hh), Math.sin(x), "(−cos)' = sin", 1e-6);
});
