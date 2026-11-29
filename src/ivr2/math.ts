// Mathematik von VR-V2 „Eine Ebene, zwei Beschreibungen“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

/* ---------- Die Ebene E und die verschobene Ebene G ---------- */
export const heightE = (x: number, y: number) => x + y; // E: z = x + y
export const heightG = (x: number, y: number) => x + y - 1; // G: z = x + y − 1  ⇔  x + y − z = 1
export const inE = (p: V3) => Math.abs(p[2] - heightE(p[0], p[1])) < 1e-9;
export const inG = (p: V3) => Math.abs(p[0] + p[1] - p[2] - 1) < 1e-9;

/* ---------- Erzeuger ---------- */
export const B1: V3 = [1, 0, 1];
export const B2: V3 = [0, 1, 1];
export const comb = (a: number, b: number): V3 => [a * B1[0] + b * B2[0], a * B1[1] + b * B2[1], a * B1[2] + b * B2[2]];
export const shadow = (p: V3): V3 => [p[0], p[1], 0];

/* ---------- Säulenraster ---------- */
export const RANGE = 2; // x, y ∈ {−2, …, 2}
export const COLUMNS: {x: number; y: number; h: number}[] = [];
for (let x = -RANGE; x <= RANGE; x++) for (let y = -RANGE; y <= RANGE; y++) COLUMNS.push({x, y, h: heightE(x, y)});

/* ---------- Beispiele ---------- */
export const TARGET: V3 = [1, 2, 3]; // 1·b₁ + 2·b₂
export const WALK: V3[] = [comb(0, 0), comb(1, 0), comb(1, 1), comb(1, 2)]; // 0 → b₁ → b₁+b₂ → b₁+2b₂
export const OFF: V3 = [1, 1, 1]; // nicht erreichbar
export const OFF_HEIGHT_E = heightE(OFF[0], OFF[1]); // Höhe von E über (1, 1)

/* ---------- Prüfungen ---------- */
const eq = (a: V3, b: V3) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('VR-V2 Mathe: ' + msg);
};
check(eq(comb(1, 2), TARGET), '1·b₁ + 2·b₂ = (1, 2, 3)');
check(eq(WALK[1], [1, 0, 1]) && eq(WALK[2], [1, 1, 2]) && eq(WALK[3], [1, 2, 3]), 'Weg 0 → b₁ → b₁+b₂ → b₁+2b₂');
check(eq(WALK.map(shadow)[3], [1, 2, 0]) && eq(shadow(WALK[1]), [1, 0, 0]) && eq(shadow(WALK[2]), [1, 1, 0]), 'Schatten (1,0) → (1,1) → (1,2)');
for (let a = -2; a <= 2; a += 0.25) for (let b = -2; b <= 2; b += 0.25) check(inE(comb(a, b)), `Knoten (${a}, ${b}) liegt auf E`);
for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) check(eq(shadow(comb(a, b)), [a, b, 0]), 'Schatten = Koeffizienten');
check(heightE(1, 2) === 3 && heightE(1, -1) === 0 && heightE(0, 0) === 0, 'Säulenhöhen (1,2)→3, (1,−1)→0, (0,0)→0');
check(COLUMNS.every((c) => c.h >= -4 && c.h <= 4), 'Säulenhöhen zwischen −4 und 4');
check(!inE(OFF) && OFF_HEIGHT_E === 2 && OFF_HEIGHT_E - OFF[2] === 1, '(1,1,1) liegt 1 unter E');
check(inG(OFF), '(1,1,1) ∈ G');
check(inE([0, 0, 0]) && !inG([0, 0, 0]), '0 ∈ E, 0 ∉ G');
check(eq(comb(0, 0), [0, 0, 0]), '0·b₁ + 0·b₂ = 0');
