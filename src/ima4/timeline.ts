// Zeitplan von MA-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['A to the minus one times B.', 1.6],
    ['infinitely many solutions.', 1.4],
    ['and the rank is one.', 1.4],
  ],
  'MA-V4',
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
  zurueck: W('Back to our'),
  spaltenA: W('The matrix A has'),
  verformt: W('As a map, it deforms'),
  e1: W('E one lands'),
  e2: W('E two on the second'),
  gitter: W('and the whole grid follows'),
  // S2
  frage: W('The equation A times X'),
  welcher: W('which point lands'),
  ablesen: W('In the deformed grid'),
  stufen: W('Five, seven lies one point six'),
  zweite: W('and one point eight steps'),
  dieselben: W('These are the same numbers'),
  // S3
  rueck: W('To find X'),
  zieht: W('The grid pulls back'),
  ankommt: W('until it arrives at one point six'),
  inverse: W('This backwards map'),
  formel: W('By the formula for'),
  also: W('So X equals'),
  // S4
  nicht: W("This doesn't work"),
  qSp: W('The matrix Q has'),
  doppelt: W('The second column is twice'),
  quetscht: W('So Q squeezes'),
  // S5
  neben: W('If B lies off this'),
  keine: W('The equation Q times X equals B has no'),
  auf: W('If B lies on the line'),
  viele: W('then many points land'),
  punkte: W('two, zero, but also'),
  gerade: W('and every point on the line'),
  unendlich: W('There are infinitely many'),
  // S6
  rueckQ: W('This cannot be played backwards'),
  woher: W('Starting from the point'),
  keineInv: W('Q has no inverse'),
  grund: W('The reason is the same'),
  rang: W('and the rank is one'),
  // S7
  beiA: W('For A, on the other'),
  invertierbar: W('Invertible means'),
  genau: W('Then for every B'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
