// Mathematik und Bild von VA-V1 „Die Wolke an der Wand“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('VA-V1 Mathe: ' + msg);
};
export const V: V3 = [40, 10, -40]; // der Filter „wärmer“
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
export const cut = (a: V3): V3 => a.map((v) => Math.min(255, Math.max(0, v))) as V3;
export const eq = (a: V3, b: V3) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);

/* ---------- Das Foto als Bildpunkte: Himmel, Mauer, Blume ---------- */
export const COLS = 48;
export const ROWS = 32;
export type Px = {c: V3; col: number; row: number; kind: 'sky' | 'wall' | 'flower'; r: number};
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const FX = 23.5; // Mitte der Blüte
const FY = 14.5;
export const A0: V3 = [240, 200, 30];
export const B0: V3 = [250, 200, 30];

export const PIXELS: Px[] = [];
for (let row = 0; row < ROWS; row++)
  for (let col = 0; col < COLS; col++) {
    const id = row * COLS + col;
    const n = [0, 1, 2].map((k) => 2 * hash(id * 3 + k) - 1); // −1 … 1
    const dx = col - FX;
    const dy = row - FY;
    const rr = Math.hypot(dx, dy);
    const petal = 8.6 + 2.0 * Math.cos(10 * Math.atan2(dy, dx));
    let c: V3;
    let kind: Px['kind'];
    if (rr < 3.6) {
      kind = 'flower';
      c = [226 + 7 * n[0], 142 + 14 * n[1], 18 + 10 * n[2]];
    } else if (rr < petal) {
      kind = 'flower';
      c = [238 + 13 * n[0], 200 + 14 * n[1], 22 + 13 * n[2]];
    } else if (row < 19) {
      kind = 'sky';
      const g = row / 19;
      c = [120 + 40 * g + 9 * n[0], 180 + 12 * g + 9 * n[1], 232 - 34 * g + 9 * n[2]];
    } else {
      kind = 'wall';
      const br = row - 19;
      const joint = br % 4 === 3 || (col + (Math.floor(br / 4) % 2) * 5) % 10 === 0;
      c = joint ? [178 + 8 * n[0], 128 + 8 * n[1], 104 + 8 * n[2]] : [150 + 13 * n[0], 90 + 12 * n[1], 70 + 12 * n[2]];
    }
    PIXELS.push({c, col, row, kind, r: hash(id + 9000)});
  }
// Zwei Blütenpunkte tragen genau die Farben aus dem Sprechtext
const pick = (col: number, row: number) => PIXELS[row * COLS + col];
export const PA = pick(18, 11);
export const PB = pick(29, 11);
PA.c = A0;
PB.c = B0;

/* ---------- Prüfungen ---------- */
check(PA.kind === 'flower' && PB.kind === 'flower', 'A und B liegen in der Blüte');
check(eq(add(A0, V), [280, 210, -10]) && eq(add(B0, V), [290, 210, -10]), 'ohne Abschneiden');
check(eq(cut(add(A0, V)), [255, 210, 0]) && eq(cut(add(B0, V)), [255, 210, 0]), 'mit Abschneiden');
check(eq(cut(add([255, 210, 0], V, -1)), [215, 200, 40]), 'zurück');
for (const p of PIXELS) {
  check(eq(cut(p.c), p.c), 'Farbe im Würfel');
  const f = cut(add(p.c, V));
  if (p.kind === 'flower') check(f[0] === 255 && f[2] === 0, 'Blume wird ganz zum Strich');
  else check(eq(f, add(p.c, V)), p.kind + ' trifft keine Wand');
  check(eq(cut(add(f, V, -1)), add(f, V, -1)), 'Rückweg ohne Wand');
}
