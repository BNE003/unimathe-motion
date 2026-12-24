// Zeitplan von VR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ivr1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Denkpausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['tip of the sum arrow.', 1.4],
    ['with the arrows.', 1.4],
    ['graph of F plus G appears.', 1.6],
  ],
  'VR-V1',
);
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3,

  // S1
  addiert: W('In the last step'),
  v1: W('V one, with the entries'),
  v2: W('and V two, with the entries'),
  zusammen: W('Together they give'),
  diesmal: W('this time without arrows'),
  // S2
  festgelegt: W('An arrow in the plane'),
  rechts: W('how far it goes to the right'),
  oben: W('how far it goes up'),
  balken: W('We place these two numbers'),
  bei1: W('For V one, the first'),
  bei2: W("For V two it's the other way"),
  // S3
  addieren: W('Now we add. On'),
  links: W('On the left, we join'),
  setzen: W('On the right, at each'),
  erste: W('At the first position'),
  zweite: W('At the second, one plus two'),
  drei: W('Both times we get three'),
  strecken: W('When we stretch by two'),
  vierzwei: W('four and two'),
  zweimal: W('That is two times'),
  // S4
  raum: W('In space, an arrow'),
  r213: W('two, one, three'),
  dreiBalken: W('That makes three bars'),
  ab4: W('From four entries on'),
  schon: W('but we can still draw'),
  rn: W('A vector in R N'),
  stelle: W('and we calculate position'),
  // S5
  polynom: W('Now a polynomial'),
  koeff: W('Its coefficients are'),
  genau: W('so exactly the bars'),
  poly2: W('The polynomial one plus two X'),
  wer: W('To add the two polynomials'),
  erhaelt: W('and we get three plus'),
  dieselbe: W("It's the same calculation"),
  matrix: W('A two-by-two matrix'),
  vierB: W('so four bars'),
  eintrag: W('Matrices, too, are added'),
  // S6
  funktion: W('And what about a function?'),
  ordnet: W('The function F assigns'),
  werte: W('We draw these values'),
  n4: W('at four positions'),
  n8: W('at eight'),
  nMehr: W('at more and more'),
  graph: W('The bars turn into'),
  reihe: W('A function is a row'),
  gAdd: W('Now we add G'),
  setzt: W('At every position, the bar'),
  viertel: W('At X equals one quarter'),
  summe175: W('which is one point seven'),
  entsteht: W('Position by position, the graph'),
  // S7
  verschieden: W('Arrows, polynomials, matrices'),
  muster: W('But in all of these'),
  regeln: W('the same rules hold'),
  reihenfolge: W('the order of addition'),
  ausklammern: W('you may factor out'),
  null: W('and there is a zero'),
  aussehen: W('These rules are what matters'),
  deshalb: W("That's why every element"),
  naechstes: W('Exactly which rules'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
