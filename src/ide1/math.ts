// Mathematik von DE-V1 „Der Flächenfaktor“. Alle Zahlen im Bild kommen von hier.
import {det, M2, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('DE-V1 Mathe: ' + msg);
};
export const A: M2 = [
  [3, 1],
  [1, 2],
];
export const a: P2 = [3, 1];
export const b0: P2 = [1, 2];
const ang = (p: P2) => Math.atan2(p[1], p[0]);
export const TH0 = ang(a) - ang(b0); // Drehwinkel, bei dem b auf der Geraden von a liegt (−45°)
export const TH1 = (-30 * Math.PI) / 180 - ang(b0); // Endlage: b zeigt auf −30°
export const bAt = (th: number): P2 => {
  const r = Math.hypot(b0[0], b0[1]);
  const w = ang(b0) + th;
  return [r * Math.cos(w), r * Math.sin(w)];
};
export const detAB = (p: P2) => a[0] * p[1] - a[1] * p[0];
check(det(A) === 5, 'det A = 5');
check(Math.abs(detAB(bAt(TH0))) < 1e-9, 'bei TH0 ist det = 0');
check(detAB(bAt(TH1)) < 0, 'Endlage negativ');
check(Math.abs((TH0 * 180) / Math.PI + 45) < 1e-9, 'TH0 = −45°');
