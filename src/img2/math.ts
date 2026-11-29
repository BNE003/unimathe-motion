// MG-V2: Teilmengen von {1, 2, 3} als Ecken des Würfels {0, 1}³. Zahlen des Videos mit Prüfungen.
import {V3} from '../ds/canvas3d/camera';
import {ok} from '../img/kitSet';

export type Bits = [number, number, number];
export const CORNERS: Bits[] = [];
for (let i = 0; i < 8; i++) CORNERS.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
export const size = (c: Bits) => c[0] + c[1] + c[2];
export const setLabel = (c: Bits) => {
  const e = [1, 2, 3].filter((_, i) => c[i]);
  return e.length ? `{${e.join(', ')}}` : '∅';
};
export const EDGES: [number, number][] = [];
for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if (size(CORNERS[i ^ j]) === 1) EDGES.push([i, j]);

// Drehung: (1, 1, 1) auf die z-Achse (Achse (1, −1, 0), Winkel arccos(1/√3)), danach 180° um z
export const TH = Math.acos(1 / Math.sqrt(3));
export const PSI = Math.PI;
const rotK = (v: V3, a: number): V3 => {
  const k: V3 = [Math.SQRT1_2, -Math.SQRT1_2, 0];
  const c = Math.cos(a);
  const s = Math.sin(a);
  const kv = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
  const kx: V3 = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
  return [0, 1, 2].map((i) => v[i] * c + kx[i] * s + k[i] * kv * (1 - c)) as V3;
};
const rotZ = (v: V3, a: number): V3 => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]];
export const turn = (v: V3, k: number): V3 => rotZ(rotK(v, k * TH), k * PSI);

ok(CORNERS.length === 8 && EDGES.length === 12, '8 Ecken, 12 Kanten');
ok([0, 1, 2, 3].map((h) => CORNERS.filter((c) => size(c) === h).length).join() === '1,3,3,1', 'Ebenen 1, 3, 3, 1');
ok(CORNERS.every((c) => Math.abs(turn(c as V3, 1)[2] - size(c) / Math.sqrt(3)) < 1e-9), 'Höhe nach dem Drehen = Anzahl/√3');
ok(setLabel([1, 0, 1]) === '{1, 3}' && setLabel([0, 0, 0]) === '∅', 'Beschriftung');
ok(CORNERS.filter((c) => c[0] === 1).length === 4, 'Hälfte der Teilmengen enthält die 1');
// Waagerechte Lage der Ebene 1 bei Kamera ph = 285° (rechts = Azimut 15°): {1} links, {2} Mitte, {3} rechts
const rx = (v: V3) => v[0] * Math.cos((15 * Math.PI) / 180) + v[1] * Math.sin((15 * Math.PI) / 180);
ok(rx(turn([1, 0, 0], 1)) < -0.6 && Math.abs(rx(turn([0, 1, 0], 1))) < 1e-9 && rx(turn([0, 0, 1], 1)) > 0.6, 'Reihenfolge {1}, {2}, {3}');
