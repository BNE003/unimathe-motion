// FR-V6: Zahlen des Videos mit Prüfungen. Leibniz-Partialsummen gegen ln 2, die Umordnung „zwei positive, ein
// negativer“ gegen 3/2·ln 2, Riemanns Zickzack zum Ziel 2 und die beiden endlichen Haufen bei Σ (−1)^(k+1)/k².
import {ok} from '../img/kitSet';

export const ALT = Array.from({length: 14}, (_, n) => {
  let s = 0;
  for (let k = 1; k <= n + 1; k++) s += (-1) ** (k + 1) / k;
  return s;
});
ok(ALT.slice(0, 4).map((v) => v.toFixed(4)).join() === '1.0000,0.5000,0.8333,0.5833', 'Leibniz 1; 0,5; 0,83; 0,58');
ok(ALT.every((s, n) => (n % 2 === 0 ? s > Math.LN2 : s < Math.LN2)) && ALT.slice(2).every((s, n) => Math.abs(s - Math.LN2) < Math.abs(ALT[n] - Math.LN2)), 'Intervalle geschachtelt um ln 2');
// Umordnung: Terme in Reihenfolge +,+,−
export const REORD: number[] = [];
{
  let p = 1;
  let q = 2;
  for (let g = 0; g < 14; g++) {
    REORD.push(1 / p, 1 / (p + 2), -1 / q);
    p += 4;
    q += 2;
  }
}
export const REORD_S = REORD.map((_, i) => REORD.slice(0, i + 1).reduce((a, b) => a + b, 0));
ok([REORD_S[2], REORD_S[5], REORD_S[8], REORD_S[11]].map((v) => v.toFixed(4)).join() === '0.8333,0.9262,0.9615,0.9801', 'Gruppensummen 0,833; 0,926; 0,962; 0,980');
{
  let s = 0;
  let p = 1;
  let q = 2;
  for (let g = 0; g < 200000; g++) {
    s += 1 / p + 1 / (p + 2) - 1 / q;
    p += 4;
    q += 2;
  }
  ok(Math.abs(s - 1.5 * Math.LN2) < 1e-5, 'Umordnung → 3/2 ln 2');
}
// Riemann: Ziel 2
export const TARGET = 2;
export const GREEDY: {s: number; pos: boolean}[] = [];
{
  let s = 0;
  let p = 1;
  let q = 2;
  for (let i = 0; i < 160; i++) {
    const pos = s <= TARGET;
    s += pos ? 1 / p : -1 / q;
    if (pos) p += 2;
    else q += 2;
    GREEDY.push({s, pos});
  }
}
export const FIRST = GREEDY.findIndex((g) => g.s > TARGET) + 1;
ok(FIRST === 8 && Math.abs(GREEDY[6].s - 1.955) < 1e-3 && Math.abs(GREEDY[7].s - 2.022) < 1e-3 && Math.abs(GREEDY[8].s - 1.522) < 1e-3, 'acht positive bis 2,02, dann 1,52');
ok(Math.abs(GREEDY[159].s - TARGET) < 0.08, 'Zickzack nähert sich 2');
// absolute Konvergenz
export const PI2 = Math.PI ** 2;
let po = 0;
let ne = 0;
for (let k = 1; k < 400000; k++) (k % 2 ? (po += 1 / (k * k)) : (ne += 1 / (k * k)));
ok(Math.abs(po - PI2 / 8) < 1e-5 && Math.abs(ne - PI2 / 24) < 1e-5, 'Haufen π²/8 und π²/24');
