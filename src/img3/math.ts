// MG-V3/V4: die endliche Abbildung f: {1, 2, 3, 4} → {1, …, 5} und Zahlen zu x² mit Prüfungen.
import {ok} from '../img/kitSet';

export const AS = [1, 2, 3, 4];
export const BS = [1, 2, 3, 4, 5];
export const F: Record<number, number> = {1: 2, 2: 4, 3: 2, 4: 5};
export const rowCount = (b: number) => AS.filter((a) => F[a] === b).length;
export const sq = (x: number) => x * x;
export const image = (xs: number[], f: (x: number) => number) => [...new Set(xs.map(f))].sort((a, b) => a - b);

ok(AS.every((a) => BS.includes(F[a])), 'f bildet nach B ab');
ok(BS.map(rowCount).join() === '0,2,0,1,1', 'Treffer je Zeile 0, 2, 0, 1, 1');
ok(image(AS, (a) => F[a]).join() === '2,4,5', 'f(A) = {2, 4, 5}');
ok(image([-2, 1, 2], sq).join() === '1,4', 'f({−2, 1, 2}) = {1, 4}');
ok([-2, 2].every((x) => sq(x) === 4) && [-3, -1, 0, 1, 3].every((x) => sq(x) !== 4), 'f⁻¹({4}) = {−2, 2}');
ok(sq(2) === 4 && Math.sqrt(4) === 2, 'liegende Parabel über 4: ±2');
