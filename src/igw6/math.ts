// GW-V6: Zahlen des Videos mit Prüfungen. Die drei Prüfungen, der Wanderer (zwei Ortskurven mit Pausen und ihr
// Schnitt), x² − 2 auf ℚ und das Halbieren für x³ + x − 1.
import {ok} from '../img/kitSet';

// stückweise lineare Kurve durch Knoten
const pl = (K: [number, number][]) => (u: number) => {
  if (u <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (u <= K[i][0]) return K[i - 1][1] + ((K[i][1] - K[i - 1][1]) * (u - K[i - 1][0])) / (K[i][0] - K[i - 1][0]);
  return K[K.length - 1][1];
};
// Ort auf dem Weg (0 Tal, 1 Gipfel) zur Tageszeit u ∈ [0, 1] (6 bis 18 Uhr), mit Pausen
export const MO = pl([[0, 0], [0.2, 0.3], [0.3, 0.3], [0.55, 0.62], [0.65, 0.62], [0.85, 0.9], [1, 1]]);
export const DI = pl([[0, 1], [0.15, 0.85], [0.25, 0.85], [0.5, 0.45], [0.6, 0.45], [0.8, 0.12], [1, 0]]);
export const D = (u: number) => MO(u) - DI(u);
let lo = 0;
let hi = 1;
for (let i = 0; i < 60; i++) {
  const m = (lo + hi) / 2;
  if (D(m) < 0) lo = m;
  else hi = m;
}
export const UX = (lo + hi) / 2;
export const HOUR = 6 + 12 * UX;
export const CLOCK = `${Math.floor(HOUR)}:${String(Math.round((HOUR % 1) * 60)).padStart(2, '0')}`;
ok(D(0) === -1 && D(1) === 1 && Math.abs(D(UX)) < 1e-9, 'Differenz von −1 nach 1 mit Nullstelle');
ok(Array.from({length: 1000}, (_, i) => i / 999).every((u, i, a) => i === 0 || (MO(u) >= MO(a[i - 1]) && DI(u) <= DI(a[i - 1]))), 'Montag steigt, Dienstag fällt (mit Pausen)');
ok(Array.from({length: 999}, (_, i) => (i + 1) / 1000).filter((u) => Math.sign(D(u)) !== Math.sign(D(u - 0.001))).length === 1, 'genau ein Treffpunkt');
// x² − 2 auf ℚ: keine rationale Nullstelle, Vorzeichenwechsel zwischen 1 und 2
ok(1 * 1 - 2 < 0 && 2 * 2 - 2 > 0, 'x² − 2: negativ bei 1, positiv bei 2');
// Halbieren
export const p3 = (x: number) => x ** 3 + x - 1;
export const BIS: {a: number; b: number; m: number; v: number}[] = [];
{
  let a = 0;
  let b = 1;
  for (let k = 0; k < 10; k++) {
    const m = (a + b) / 2;
    const v = p3(m);
    BIS.push({a, b, m, v});
    if (v < 0) a = m;
    else b = m;
  }
  BIS.push({a, b, m: (a + b) / 2, v: p3((a + b) / 2)});
}
ok(BIS[0].v === -0.375 && Math.abs(BIS[1].v - 0.171875) < 1e-12 && BIS[0].m === 0.5 && BIS[1].m === 0.75, 'f(0,5) = −0,375, f(0,75) ≈ 0,17');
const last = BIS[10];
ok(last.b - last.a === 1 / 1024 && last.a.toFixed(3) === '0.682' && last.b.toFixed(3) === '0.683' && Math.round(((last.a + last.b) / 2) * 1000) === 682, 'nach zehn Schritten [0,6816; 0,6826], ξ ≈ 0,682');
