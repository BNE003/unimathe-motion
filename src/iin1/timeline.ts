// Zeitplan von IN-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['then not a prime after all.', 1.4],
    ['still nothing moves.', 1.4],
    ['and the chain breaks.', 1.4],
  ],
  'IN-V1',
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
  eins: W('One. One plus three'),
  s2: W('plus three, four'),
  s3: W('Plus five'),
  s4: W('Plus seven'),
  s5: W('Plus nine'),
  summe: W('The sum of the first'),
  jedenfalls: W('At least for these'),
  doch: W('But examples'),
  euler: W('Remember Euler'),
  kette: W("Let's write the statements"),
  zwischen: W('Between any two neighbours'),
  verlangt: W('Induction asks'),
  anfang: W('The start:'),
  schritt: W('And the step:'),
  dann: W('Then the first true'),
  versprechen: W('An arrow is a promise'),
  sagtnicht: W("It doesn't say"),
  fallsja: W('It only says'),
  deshalb: W("That's why you need the start"),
  nimm: W('Take the statement'),
  jeder: W('Every arrow holds, because'),
  keine: W('But not a single card'),
  ff: W('False implies false'),
  ebenso: W('You need every arrow'),
  bei39: W('With Euler, all'),
  gebrochen: W('But the arrow from'),
  einziger: W('A single missing'),
  warum: W('Why do all of them'),
  angen: W('Suppose one card'),
  kleinste: W('Then there is a smallest'),
  erste: W('It is not the first one'),
  vorg: W('So it has a predecessor'),
  pfeilvom: W('The arrow from the predecessor'),
  aber: W('But every arrow holds.'),
  wid: W('A contradiction'),
  keinef: W('There is no false'),
  schluss: W('A start and every arrow, then'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
