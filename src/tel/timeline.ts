// Zeitplan zur Teleskopreihe Σ 3/(n(n+3)). Aufnahme und Wortzeiten: voice.ts (gemessen), Wörter der Sprache: text.ts.
// Zusätzliche Stille (GAP, Sekunden nach dem Abschnitt) nur in Satzpausen.
import {S, CUT, VOICE_END, WORDS} from './voice';
import {buildClips} from './clips';
import {SUB, WD} from './text';
export {VOICE} from './voice';
export const MUSIC = 'music-tel.wav';

const GAP: Record<number, number> = {
  1: 0.9,
  3: 4.75, // Bruch zerlegen und kürzen
  4: 1.2, // Zeilen stehen
  6: 1.1, // erstes Paar verschwindet
  7: 2.0, // weitere Zeilen rücken nach
  8: 2.1, // Restglieder wandern in die Formel
  9: 1.1,
  10: 1.1,
  11: 1.9, // Restterme verschwinden
  12: 1.8, // Sechstel
  13: 3.3, // Ergebnis lesen
};
const B = buildClips(S, CUT, VOICE_END, WORDS, GAP);
export const {A, E} = B;
export const VOICE_PIECES = B.pieces;
export const TOTAL = B.total;
const w = (i: number, k: keyof typeof WD) => B.W(i, WD[k][0] as string, (WD[k][1] as number | undefined) ?? 0);

export const T = {
  inf: w(0, 'inf'),
  preview: A(1),
  trick: w(1, 'trick'),
  three: w(1, 'three'),
  split: A(2),
  two: w(2, 'two'),
  n3: [w(3, 'w3'), w(3, 'wAs'), w(3, 'wN'), w(3, 'wMinus'), w(3, 'wN2')],
  num: E(3) + 0.2,
  ident: A(4) - 0.75,
  series: w(4, 'series'),
  write: w(4, 'write'),
  table: w(4, 'write') - 0.35,
  look: A(5),
  neg: w(6, 'neg'),
  cancels: w(6, 'cancels'),
  pos: w(6, 'pos'),
  cancel1: E(6) - 0.15,
  fifth: w(7, 'fifth'),
  sixth: w(7, 'sixth'),
  all: w(7, 'all'),
  scroll1: E(7) + 1.5,
  finite: A(8),
  first3: w(8, 'first3'),
  last3: w(8, 'last3'),
  coll: E(8) + 0.25,
  name: w(9, 'name'),
  limit: A(10),
  lim: w(10, 'lim'),
  inf2: w(10, 'inf2'),
  rest: w(11, 'rest'),
  zero: w(11, 'zero'),
  gone: E(11) + 0.75,
  only: w(12, 'only'),
  sixths: E(12) + 0.15,
  sum: w(13, 'sum'),
  final: E(13) + 0.45,
  box: E(13) + 1.3,
  cta: A(14),
  stores: w(14, 'app'),
};
export const SUBTITLES: [number, number, string][] = SUB.map((s, i) => [A(i), E(i), s]);
