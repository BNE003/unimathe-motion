// Mathematik von VR-V4 „Wo sich Ebenen treffen“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const eq = (a: V3, b: V3) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('VR-V4 Mathe: ' + msg);
};

/* ---------- Räume ---------- */
export const heightE = (x: number, y: number) => x + y; // E: z = x + y
export const inE = (p: V3) => Math.abs(p[2] - p[0] - p[1]) < 1e-9;
export const inW = (p: V3) => Math.abs(p[2]) < 1e-9; // W: z = 0
export const inZ = (p: V3) => Math.abs(p[0]) < 1e-9 && Math.abs(p[1]) < 1e-9; // Z = span((0, 0, 1))

export const B1: V3 = [1, 0, 1];
export const B2: V3 = [0, 1, 1];
export const E1: V3 = [1, 0, 0];
export const E2: V3 = [0, 1, 0];
export const DIR: V3 = [1, -1, 0]; // Richtung von E ∩ W
export const ON_LINE: V3 = [1, -1, 0];

/* ---------- Zerlegung v = e + w (E + W) ---------- */
export const VV: V3 = [1, 2, 5];
export const eOf = (t: number): V3 => [1 + t, 4 - t, 5];
export const wOf = (t: number): V3 => [-t, -2 + t, 0];
export const E0: V3 = eOf(0); // (1, 4, 5)
export const W0: V3 = wOf(0); // (0, −2, 0)

// Weitere Punkte, die kurz erreicht werden: e über die x-Koordinate, w waagerecht in y; bzw. e über y, w in x
export const MORE: {p: V3; e: V3}[] = [
  {p: [-1, 1, 3], e: [-1, 4, 3]},
  {p: [2, -1, -2], e: [-1, -1, -2]},
];

/* ---------- Zerlegung v = e + z (E ⊕ Z) ---------- */
export const EZ: V3 = [1, 2, 3];
export const ZZ: V3 = [0, 0, 2];

/* ---------- Drehung von E um die z-Achse ---------- */
// Ebene U_φ: E um den Winkel φ um die z-Achse gedreht. Höhe über (x, y): (x, y) zurückdrehen, dann x + y.
export const heightRot = (phi: number) => (x: number, y: number) => {
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  return c * x + s * y + (-s * x + c * y);
};
export const lineDirRot = (phi: number): V3 => [Math.cos(phi) * 1 - Math.sin(phi) * -1, Math.sin(phi) * 1 + Math.cos(phi) * -1, 0];

/* ---------- Prüfungen ---------- */
check(eq(DIR, sub(B1, B2)) && eq(DIR, sub(E1, E2)), '(1, −1, 0) = b₁ − b₂ = e₁ − e₂');
check(inE(DIR) && inW(DIR), '(1, −1, 0) ∈ E ∩ W');
for (let t = -2; t <= 2; t += 0.25) {
  check(inE(eOf(t)) && inW(wOf(t)) && eq(add(eOf(t), wOf(t)), VV), `Zerlegung mit t = ${t}`);
  check(eq(sub(eOf(t), E0), [t * DIR[0], t * DIR[1], t * DIR[2]]), 'Gleitlinie parallel zur Schnittgeraden');
}
check(eq(E0, [1, 4, 5]) && eq(W0, [0, -2, 0]), 'e = (1, 4, 5), w = (0, −2, 0)');
for (const {p, e} of MORE) check(inE(e) && inW(sub(p, e)), 'weitere Punkte zerlegbar');
check(inE(EZ) && inZ(ZZ) && eq(add(EZ, ZZ), VV), '(1, 2, 5) = (1, 2, 3) + (0, 0, 2)');
check(heightE(1, 2) === 3, 'Säule über (1, 2) hat Höhe 3');
// E ∩ Z = {0}: (0, 0, s) ∈ E ⇔ s = 0
for (const s of [-2, -1, 1, 2]) check(!inE([0, 0, s]), 'nur 0 in E ∩ Z');
// gedrehte Ebenen sind nie waagerecht und schneiden den Boden in einer Geraden durch 0
for (let phi = 0; phi <= 2.2; phi += 0.1) {
  const h = heightRot(phi);
  const d = lineDirRot(phi);
  check(Math.abs(h(d[0], d[1])) < 1e-9 && Math.hypot(d[0], d[1]) > 1, 'Schnittgerade der gedrehten Ebene');
  check(Math.abs(h(1, 0)) + Math.abs(h(0, 1)) > 0.5, 'gedrehte Ebene nicht waagerecht');
}
check(2 + 2 - 1 === 3 && 2 + 2 - 3 === 1 && 2 + 1 - 0 === 3, 'Dimensionsformeln');
