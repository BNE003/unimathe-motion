// Zeitplan zur 4×4-Determinante. Aufnahme und Wortzeiten: voice.ts (gemessen), Wörter der Sprache: text.ts.
// Zusätzliche Stille (GAP, Sekunden nach dem Abschnitt) nur in Satzpausen.
import {S, CUT, VOICE_END, WORDS} from './voice';
import {buildClips} from './clips';
import {SUB, WD} from './text';
export {VOICE} from './voice';
export const MUSIC = 'music-zd.wav';

const GAP: Record<number, number> = {
  1: 1.1,
  2: 0.9,
  3: 1.7, // Kopie der Zeile kommt an
  4: 3.6, // drei Zeilenoperationen
  5: 1.9, // Nullen ansehen
  6: 1.1,
  7: 3.9, // erste Zeile wird leer
  8: 1.8, // Dreieck ansehen
  9: 1.2,
  10: 1.7,
  11: 3.6, // Ergebnis und drei Schritte lesen
};
const B = buildClips(S, CUT, VOICE_END, WORDS, GAP);
export const {A, E} = B;
export const VOICE_PIECES = B.pieces;
export const TOTAL = B.total;
const w = (i: number, k: keyof typeof WD) => B.W(i, WD[k][0] as string, (WD[k][1] as number | undefined) ?? 0);

const o1 = w(4, 'first') - 0.35;
const o2 = w(7, 'r2') - 0.35;
export const T = {
  det: w(0, 'det'),
  laplace: w(0, 'four') + 0.1,
  back: A(1) - 0.1, // Unterdeterminanten verschwinden
  sarrus: w(1, 'sarrus'),
  not: w(1, 'not'),
  prop: A(2),
  propW: w(2, 'prop'),
  mult: w(3, 'mult'),
  other: w(3, 'other'),
  same: w(3, 'same'),
  work: A(4) - 0.45, // Tafel weg, Matrix rechnet
  // [Beginn, Dauer] je Operation: die erste langsam, die nächsten schneller
  ops1: [o1, o1 + 2.9, o1 + 4.7],
  dur1: [2.8, 1.75, 1.75],
  zeros: w(5, 'zeros'),
  ones: w(6, 'ones'),
  ops2: [o2, o2 + 3.05, o2 + 5.35],
  dur2: [2.95, 2.25, 2.25],
  rows: [w(7, 'r2'), w(7, 'r3'), w(7, 'r4')],
  tri: w(8, 'tri'),
  diag: w(9, 'diag'),
  mul: w(9, 'mul'),
  f: [w(10, 'five'), w(10, 'o1'), w(10, 'o2'), w(10, 'o3')],
  eq: w(10, 'eq') + 0.1,
  again: A(11) - 0.35, // Ausgangsmatrix kommt zurück
  done: w(11, 'done'),
  box: w(11, 'done') + 0.9,
  without: w(11, 'without'),
  cta: A(12),
  stores: w(12, 'app'),
};
export const SUBTITLES: [number, number, string][] = SUB.map((s, i) => [A(i), E(i), s]);
