// GR-V5: Zahlen des Videos mit Prüfungen. Reduktion ℤ → ℤ/12, Säulen, Vorzeichen auf D₃, ℤ/2 ≅ {±1}.
import {ok} from '../img/kitSet';
import {comp, D3, mod} from '../igr/kitGroup';

export const NMIN = -12;
export const NMAX = 26;
ok(mod(14, 12) === 2 && mod(26, 12) === 2 && mod(-3, 12) === 9, '14, 26 ↦ 2, −3 ↦ 9');
ok(mod(9 + 5, 12) === mod(mod(9, 12) + mod(5, 12), 12) && mod(9 + 5, 12) === 2, '9 + 5 ↦ 2 auf beiden Wegen');
let hom = true;
for (let a = -30; a <= 30; a++) for (let b = -30; b <= 30; b++) if (mod(a + b, 12) !== mod(mod(a, 12) + mod(b, 12), 12)) hom = false;
ok(hom, 'Reduktion ist ein Homomorphismus');
const col = (r: number) => Array.from({length: NMAX - NMIN + 1}, (_, i) => NMIN + i).filter((n) => mod(n, 12) === r);
export const KER = col(0);
export const COL2 = col(2);
ok(KER.join() === '-12,0,12,24' && COL2.join() === '-10,2,14,26', 'Säulen über 0 und 2');
ok(COL2.every((n, i) => n - KER[i] === 2) && 14 - 2 === 12, 'Säule über 2 = 2 + Kern');
ok(D3.every((a) => D3.every((b) => D3.find((d) => d.p.join() === comp(a.p, b.p).join())!.side === a.side * b.side)), 'Vorzeichen ist ein Homomorphismus');
ok(D3.filter((d) => d.side === 1).map((d) => d.name).join() === 'e,r,r²', 'Kern = Drehungen');
const z2 = [0, 1];
const pm = [1, -1];
ok(z2.every((a) => z2.every((b) => pm[(a + b) % 2] === pm[a] * pm[b])), 'ℤ/2 ≅ {±1}');
