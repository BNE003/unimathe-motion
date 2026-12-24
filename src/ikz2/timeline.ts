// Zeitplan von KZ-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['That is where I lies.', 1.4],
    ['a quarter turn, counterclockwise.', 1.4],
    ['so minus I.', 1.4],
  ],
  'KZ-V2',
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
  mal2: W('Times two stretches'),
  minus: W('times minus one gives it'),
  undI: W('And times I?'),
  zweimal: W('Times I twice is'),
  vierteld: W("That's why times I is a quarter"),
  landet: W("One doesn't land"),
  dort: W('That is where I lies.'),
  soWird: W('So the number line'),
  punkt: W('The number A plus B I is the point'),
  waag: W('The real numbers lie'),
  gauss: W('This plane is called'),
  addieren: W('Adding means shifting'),
  summe: W('Two plus I plus one plus two I'),
  haengt: W('You attach the second'),
  malI: W('Times I, on the other hand'),
  aus: W('Two plus I becomes'),
  punkt21: W('The point two, one lands'),
  jeder: W('Every point moves'),
  dreht: W('If you keep rotating'),
  uhr: W('The powers of I run'),
  hoch: W('For I to the two thousand'),
  rest: W('The remainder is two'),
  durch: W('And one over I'),
  allg: W('What does a general'),
  nimm: W('Take two plus three I'),
  ausm: W('Expanded, that is'),
  zweite: W('The second one is its'),
  zusammen: W('Together, that gives'),
  jedes: W('Every product mixes'),
  heraus: W('The result is the old'),
  wie: W('How exactly, the fourth'),
  schluss: W("Times I is a quarter turn. That's"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
