// Zeitplan von DR-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr6-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['can hardly be told apart.', 1.4],
    ['how calculators work.', 1.4],
    ['the function itself.', 1.4],
  ],
  'DR-V6',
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
  tang: W('The tangent agrees'),
  was: W('What if you'),
  poly: W('A polynomial of degree two'),
  taylor: W('These are Taylor polynomials'),
  sinus: W('For the sine at'),
  daraus: W('This gives: x'),
  schau: W('Look at the'),
  gerade: W('the line follows'),
  dritt: W('The polynomial of degree three'),
  jeder: W('Every new summand'),
  wie: W('How good is'),
  beiX: W('At x equals'),
  liefert: W('The line gives'),
  stufe: W('Every stage makes'),
  ehoch: W('For E to'),
  tpoly: W('The Taylor polynomial is'),
  unendl: W('With infinitely many'),
  schluss: W('The tangent copies'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
