// Zeitplan von IN-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the binomial formula.', 1.4],
    ['is exactly the same.', 1.4],
    ['plus six.', 1.4, 0],
  ],
  'IN-V3',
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
  frage: W('Every induction step begins'),
  findest: W('Once you find it'),
  rest: W('What is left over is a rest'),
  ungerade: W('First example'),
  steckt: W('The square of five by five'),
  nachV: W('By the hypothesis, these are'),
  winkel: W('The rest is an L-shape'),
  binom: W('And N squared plus two N plus one is'),
  pyr: W('The sum of the square numbers'),
  oben: W('At the top one cube'),
  l2: W('below it four'),
  l3: W('then nine'),
  l4: W('then sixteen'),
  dreissig: W('thirty altogether'),
  formel: W('The formula N times'),
  auch30: W('also thirty'),
  naechste: W('For the next pyramid'),
  schicht: W('five by five', 1),
  alte: W('The old pyramid is'),
  rechnung: W('In the calculation, we factor'),
  uebrig: W('What remains is two N'),
  statt: W('Instead of laboriously'),
  dasselbe: W('is exactly the same'),
  teil: W('With divisibility'),
  beh: W('Claim: seven to'),
  reihen: W('Seven squared is'),
  jede: W('Every row without'),
  spalte: W('What is left is the last column'),
  weg: W('We take one away'),
  sechs: W('Six remain'),
  allg: W('In general, seven'),
  rezept: W('Three examples, one recipe'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
