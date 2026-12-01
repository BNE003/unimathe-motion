// FR-V3: Zahlen des Videos mit Prüfungen. Herons Brüche, ihre Fehler und richtigen Stellen, die geschachtelten
// Intervalle [Breite, Länge] um √2, die Fixpunkte und die Quadratfolge 2, 4, 16, 256.
import {ok} from '../img/kitSet';

// Brüche als [Zähler, Nenner] (BigInt, damit 577² − 2·408² exakt bleibt)
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcd(b, a % b));
export const HF: [bigint, bigint][] = [[2n, 1n]];
for (let k = 0; k < 4; k++) {
  const [p, q] = HF[k];
  const P = p * p + 2n * q * q; // (p/q + 2q/p)/2 = (p² + 2q²)/(2pq)
  const Q = 2n * p * q;
  const g = gcd(P, Q);
  HF.push([P / g, Q / g]);
}
export const L = HF.map(([p, q]) => Number(p) / Number(q));
export const B = L.map((x) => 2 / x);
ok(HF.slice(1, 4).map(([p, q]) => `${p}/${q}`).join() === '3/2,17/12,577/408', 'Heron 3/2, 17/12, 577/408');
ok(HF[4][0] === 665857n && HF[4][1] === 470832n, 'fünftes Glied 665857/470832');
ok(HF.slice(1).every(([p, q]) => p * p - 2n * q * q === 1n), 'p² − 2q² = 1');
ok(L.slice(1).every((x, i) => x < L[i]) && L.every((x, i) => x >= B[i]) && B.slice(1).every((x, i) => x > B[i]), 'Länge fällt, bleibt über der Breite, Breite wächst');
export const ERR = L.map((x) => x - Math.SQRT2);
export const digits = (x: number) => {
  const s = x.toFixed(13);
  const r = Math.SQRT2.toFixed(13);
  let k = 0;
  while (s[k] === r[k]) k++;
  return Math.max(0, k - 2);
};
ok([digits(L[1]), digits(L[2]), digits(L[3]), digits(L[4])].join() === '0,2,5,11', 'richtige Stellen 0, 2, 5, 11');
// Intervalle [Breite, Länge]
export const IV: [number, number][] = L.slice(0, 4).map((x, i) => [B[i], x]);
ok(IV.every(([a, b]) => a < Math.SQRT2 && Math.SQRT2 < b) && IV.slice(1).every(([a, b], i) => a > IV[i][0] && b < IV[i][1]), 'Intervalle geschachtelt um √2');
ok(Math.abs(IV[1][0] - 4 / 3) < 1e-15 && Math.abs(IV[2][0] - 24 / 17) < 1e-15 && Math.abs(IV[3][0] - 816 / 577) < 1e-15, 'Breiten 4/3, 24/17, 816/577');
// Fixpunkt
export const heron = (x: number) => (x + 2 / x) / 2;
ok(Math.abs(heron(Math.SQRT2) - Math.SQRT2) < 1e-15, 'Fixpunkt √2');
// Falle
export const SQ = [2, 4, 16, 256, 65536];
ok(SQ.slice(1).every((v, i) => v === SQ[i] ** 2), 'Quadratfolge 2, 4, 16, 256');
ok([0, 1].every((a) => a === a * a), 'Fixpunkte von a = a²: 0 und 1');
