// Zustand der Bühne zu jedem Zeitpunkt: aktuelle Matrix, Kamera, Form der Fläche, Sichtbarkeiten.
import {clamp, easeInOutCubic, lerp} from '../math';
import {Mat, H1, H2, I, mixM, P, path} from './linear';
import {DUR, T} from './timeline';

type Key = [number, number, number?];
export const kv = (t: number, v0: number, keys: Key[]) => keys.reduce((v, [at, to, d]) => (t <= at ? v : lerp(v, to, easeInOutCubic(clamp((t - at) / (d ?? 0.5))))), v0);

export const BACK = 0.95; // Zurücksetzen auf die Einheitsmatrix
export const KREIS = 1.6;
export const sA = (t: number) => kv(t, 0, [[T.wackel, 0.17, 0.75], [T.wackel + 0.8, 0, 0.85], [T.trans, 1, DUR.trans], [T.kreis, 0, 0.95], [T.kreis2, 1, KREIS], [T.zurueckB, 0, BACK]]);
export const sB = (t: number) => kv(t, 0, [[T.transB, 1, DUR.transB], [T.zurueckC, 0, BACK]]);
export const sC = (t: number) => kv(t, 0, [[T.kollaps, 1, DUR.kollaps], [T.zurueckP, 0, BACK], [T.transP, 1, DUR.transP]]);
const UNFOLD = T.warum - 0.35;
export const matAt = (t: number): Mat => {
  if (t < T.ebene + 0.9) {
    const h1 = kv(t, 0, [[T.gitter, 1, 1.15], [UNFOLD, 0, 1.2]]);
    const h2 = kv(t, 0, [[T.platt, 1, 0.95], [UNFOLD, 0, 1.2]]);
    return mixM(mixM(I, H1, h1), H2, h2);
  }
  if (t < T.zurueckB + BACK) return path('A', sA(t));
  if (t < T.zurueckC + BACK) return path('B', sB(t));
  return path('C', sC(t));
};

/* ---------- Kamera: beide Achsen haben immer denselben Maßstab u ---------- */
export type Cam = {ox: number; oy: number; u: number};
export const CAMS: {at: number; dur: number; c: Cam}[] = [
  {at: -1, dur: 0.1, c: {ox: 540, oy: 850, u: 150}},
  {at: T.ebene, dur: 1.15, c: {ox: 300, oy: 1160, u: 430}},
  {at: T.mat, dur: 1.1, c: {ox: 160, oy: 1222, u: 187}},
  {at: T.zurueckB, dur: BACK, c: {ox: 635, oy: 1085, u: 250}},
  {at: T.zurueckC, dur: BACK, c: {ox: 115, oy: 1130, u: 134}},
];
export const camAt = (t: number): Cam =>
  CAMS.reduce<Cam>((v, {at, dur, c}) => {
    const e = easeInOutCubic(clamp((t - at) / dur));
    return e <= 0 ? v : {ox: lerp(v.ox, c.ox, e), oy: lerp(v.oy, c.oy, e), u: v.u * Math.pow(c.u / v.u, e)};
  }, CAMS[0].c);
export const px = (c: Cam, p: P): P => [c.ox + p[0] * c.u, c.oy - p[1] * c.u];

export const planeO = (t: number) => kv(t, 0.32, [[T.gitter - 0.1, 1, 0.5], [T.warum + 0.4, 0.75, 0.8], [T.karten, 0, 0.45]]);
export const square = (t: number) => kv(t, 0, [[T.quad, 1, 0.95]]); // Aufspannen des Quadrats
export const round = (t: number) => kv(t, 0, [[T.kreis + 0.1, 1, 0.8], [T.zurueckB, 0, BACK]]); // Quadrat → Kreis
export const vecO = (t: number) => kv(t, 1, [[T.kreis, 0.25, 0.4], [T.zurueckB, 1, 0.5], [T.zurueckP, 0, 0.35]]);
export const shapeO = (t: number) => kv(t, 1, [[T.zurueckP, 0, 0.35]]);
export const ghostO = (t: number) => kv(t, 0, [[T.trans, 1, 0.6], [T.recht - 0.1, 0.25, 0.4], [T.det5, 1, 0.4], [T.zurueckB, 0, 0.6], [T.transB, 1, 0.6], [T.zurueckC, 0, 0.6], [T.kollaps, 1, 0.8], [T.zurueckP, 0, 0.4]]);
export const refO = (t: number) => kv(t, 0, [[T.ebene, 1, 0.8]]);
export const fO = (t: number) => kv(t, 0, [[T.matB + 0.9, 1, 0.5], [T.zurueckC + 0.2, 0, 0.4]]);
