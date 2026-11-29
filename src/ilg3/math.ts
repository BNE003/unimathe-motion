// LG-V3: Zahlen des Videos mit Prüfungen. Schlösser 1–4 (Spalten), Schlüssel a–d (Zeilen); ∀x∃y gegen ∃y∀x.
import {ok} from '../img/kitSet';

export type Pt = [number, number]; // [Schloss 0..3, Schlüssel 0..3]
export const DIAG: Pt[] = [0, 1, 2, 3].map((i) => [i, i]);
export const ROW_B: Pt[] = [0, 2, 3].map((i) => [i, 1]);
export const forallExists = (P: Pt[]) => [0, 1, 2, 3].every((x) => P.some(([px]) => px === x));
export const existsForall = (P: Pt[]) => [0, 1, 2, 3].some((y) => [0, 1, 2, 3].every((x) => P.some(([px, py]) => px === x && py === y)));
export const NO_C3 = DIAG.filter(([x, y]) => !(x === 2 && y === 2));
export const emptyCols = (P: Pt[]) => [0, 1, 2, 3].filter((x) => !P.some(([px]) => px === x));

ok(forallExists(DIAG) && !existsForall(DIAG), 'Diagonale: ∀∃ wahr, ∃∀ falsch');
ok(forallExists([...DIAG, ...ROW_B]) && existsForall([...DIAG, ...ROW_B]), 'volle Zeile b: beide wahr');
ok(!forallExists(NO_C3) && emptyCols(NO_C3).join() === '2', 'ohne (3, c): Spalte 3 leer');
// über ℝ: y > x; zu x = 2 passt y = 3; die Zeile y = 3 verlässt das Gebiet bei x = 3, Gegenbeispiel x = 4
ok(3 > 2 && !(3 > 4), 'y = 3 ist nicht größer als x = 4');
// ∃∀ ⇒ ∀∃ für alle Punktmengen im 2×2-Gitter
for (let m = 0; m < 16; m++) {
  const P: Pt[] = [];
  for (let k = 0; k < 4; k++) if (m & (1 << k)) P.push([k & 1, k >> 1]);
  const fe = [0, 1].every((x) => P.some(([px]) => px === x));
  const ef = [0, 1].some((y) => [0, 1].every((x) => P.some(([px, py]) => px === x && py === y)));
  ok(!ef || fe, '∃∀ ⇒ ∀∃');
}
