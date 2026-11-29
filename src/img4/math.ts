// MG-V4: Zahlen des Videos mit Prüfungen.
import {ok} from '../img/kitSet';
import {BS, rowCount} from '../img3/math';

export const sq = (x: number) => x * x;
// Treffer der waagerechten Linie auf Höhe y bei x² auf D = ℝ bzw. D = [0, ∞)
export const hitsR = (y: number) => (y < 0 ? 0 : y === 0 ? 1 : 2);
export const hitsPos = (y: number) => (y < 0 ? 0 : 1);
export const lin = (x: number) => 2 * x + 3;
export const linInv = (y: number) => (y - 3) / 2;
// Spiegeln an y = x als Umklappen: Anteil auf der Diagonalen bleibt, der Rest schrumpft über cos
export const flip = (p: [number, number], k: number): [number, number] => {
  const m = (p[0] + p[1]) / 2;
  const n = ((p[0] - p[1]) / 2) * Math.cos(Math.PI * k);
  return [m + n, m - n];
};

ok(BS.map(rowCount).join() === '0,2,0,1,1', 'Zeilen 0, 2, 0, 1, 1');
ok(hitsR(1) === 2 && hitsR(-1) === 0, 'x² auf ℝ: Höhe 1 zwei Treffer, Höhe −1 keiner');
ok(sq(-1) === 1 && sq(1) === 1, 'f₁(−1) = f₁(1) = 1');
ok(linInv(1) === -1 && lin(-1) === 1 && [-3, 0, 2, 7].every((y) => lin(linInv(y)) === y), 'Umkehrung von 2x + 3');
ok(Math.abs(flip([2, 4], 1)[0] - 4) < 1e-12 && Math.abs(flip([2, 4], 1)[1] - 2) < 1e-12, 'Spiegelbild von (2, 4) ist (4, 2)');
