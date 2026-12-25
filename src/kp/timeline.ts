// Zeitplan zu „(1+i)^100 ohne Taschenrechner“. Aufnahme und Wortzeiten: voice.ts (gemessen), Wörter der Sprache: text.ts.
// Zusätzliche Stille (GAP, Sekunden nach dem Abschnitt) nur in Satzpausen.
import {S, CUT, VOICE_END, WORDS} from './voice';
import {buildClips} from './clips';
import {SUB, WD} from './text';
export {VOICE} from './voice';
export const MUSIC = 'music-kp.wav';

const GAP: Record<number, number> = {
  1: 2.5, // binomische Formel ausrechnen
  3: 1.45, // i² wird zu −1
  5: 1.1, // Zwischenergebnis steht
  6: 0.8,
  7: 1.1, // i^50 leuchtet
  10: 2.1, // zweiter Durchlauf
  11: 1.3, // Exponent einsetzen, Drehung beginnt
  13: 1.9, // = −1
  14: 2.3, // Ergebnis lesen
};
const B = buildClips(S, CUT, VOICE_END, WORDS, GAP);
export const {A, E} = B;
export const VOICE_PIECES = B.pieces;
export const TOTAL = B.total;
const w = (i: number, k: keyof typeof WD) => B.W(i, WD[k][0] as string, (WD[k][1] as number | undefined) ?? 0);

export const T = {
  coll: w(0, 'coll'),
  top: A(1) + 0.05,
  look: w(1, 'look'),
  square: w(1, 'square'),
  expand: E(1) + 0.1,
  simp: A(2) + 0.25,
  iq: w(3, 'iq'),
  iqNeg: w(3, 'iqNeg'),
  put: E(3) + 0.1,
  ones: w(4, 'ones'),
  cancel: w(4, 'cancel'),
  two: w(5, 'two'),
  subst: A(6),
  orig: w(6, 'orig'),
  rules: w(7, 'rules'),
  sepTwo: w(7, 'sepTwo'),
  sepI: w(7, 'sepI'),
  plane: A(8),
  per: A(9),
  four: w(9, 'four'),
  st: [w(10, 's1'), w(10, 's2'), w(10, 's3'), w(10, 's4')],
  loop2: E(10) + 0.3,
  small: A(11) - 0.35,
  fifty: [w(11, 'n50'), w(11, 'nEq'), w(11, 'n12'), w(11, 'nMal'), w(11, 'n4'), w(11, 'nPlus'), w(11, 'n2')],
  pow1: E(11) + 0.2,
  spin0: E(11) + 0.75,
  pow2: A(12) + 0.1,
  spin1: w(12, 'left') + 0.15,
  step1: w(12, 'step1'),
  step2: w(13, 'step2') - 0.1,
  neg: w(13, 'neg'),
  one: E(13) + 0.45,
  back: A(14) - 0.1,
  huge: w(14, 'huge'),
  single: w(14, 'single'),
  cta: A(15),
  stores: w(15, 'app'),
};
export const SUBTITLES: [number, number, string][] = SUB.map((s, i) => [A(i), E(i), s]);
