// Zeitplan zu „Welches Konvergenzkriterium?“. Aufnahme und Wortzeiten: voice.ts (gemessen), Wörter der Sprache: text.ts.
// Zusätzliche Stille (GAP, Sekunden nach dem Abschnitt) nur in Satzpausen.
import {S, CUT, VOICE_END, WORDS} from './voice';
import {buildClips} from './clips';
import {SEC, SUB, WD} from './text';
export {VOICE} from './voice';
export const MUSIC = 'music-kk.wav';

type K = keyof typeof SEC;
const G: Partial<Record<K, number>> = {
  zero: 2.2, // durch n teilen, 1/n → 0, 2/3
  div: 1.3,
  only: 1.9, // Lernzettel 1
  why: 2.4, // Quotient zerlegen und kürzen
  conv1: 1.9, // Lernzettel 2
  rootwhy: 1.0,
  conv2: 4.2, // mit und ohne Exponent, Lernzettel 3
  eq: 1.7,
  convl: 4.1, // bedingt konvergent, Lernzettel 4
  prove: 1.95, // Kette der Abschätzung
  major: 3.0, // Majorante und Minorante
  more: 0.9,
};
const GAP: Record<number, number> = Object.fromEntries(Object.entries(G).map(([k, v]) => [SEC[k as K], v]));
const B = buildClips(S, CUT, VOICE_END, WORDS, GAP);
export const VOICE_PIECES = B.pieces;
export const TOTAL = B.total;
export const A = (k: K) => B.A(SEC[k]);
export const E = (k: K) => B.E(SEC[k]);
type M = keyof typeof WD;
const w = Object.fromEntries((Object.keys(WD) as M[]).map((k) => { const [s, word, nth] = WD[k] as [K, string, number?]; return [k, B.W(SEC[s], word, nth ?? 0)]; })) as Record<M, number>;

export const T = {
  ...w,
  q: A('q'),
  s2: A('zero') - 0.35,
  harm: A('warn') - 0.35,
  g1: E('only') + 0.15,
  s3: A('fact') + 0.05,
  g2: E('conv1') + 0.45,
  s4: A('root') + 0.05,
  cmp: E('conv2') + 0.4,
  g3: E('conv2') + 2.65,
  s5: A('rule') + 0.05,
  s6: A('alt') - 0.4,
  cond2: E('convl') + 0.4,
  g4: E('convl') + 2.6,
  s7: A('poly') + 0.05,
  s7b: A('prove') - 0.1,
  pair: A('major') - 0.15,
  g5: A('guide') - 0.75,
  full: E('guide') - 0.2,
  cta: A('app'),
  stores: w.app,
};
export const SUBTITLES: [number, number, string][] = SUB.map((s, i) => [B.A(i), B.E(i), s]);
