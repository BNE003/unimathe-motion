// Zeitplan von RI-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the same as minus one.', 1.4],
    ['larger than just zero.', 1.4],
    ['is its partner.', 1.4],
  ],
  'RI-V2',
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
  auf: W('On the clock with six hours'),
  was: W('What does times two do'),
  jede: W('Every hour jumps'),
  e1: W('One to two'),
  drei: W('three to six'),
  vier: W('Four jumps'),
  zahl: W('On the number line, times two was'),
  band: W('On the clock, stretching'),
  fallen: W('In the process, two'),
  m3: W('Times three winds'),
  m5: W('And times five'),
  spiegelt: W('Times five reflects'),
  schauen: W("Let's see what"),
  zm3: W('Two times three is zero'),
  solche: W('Such elements are'),
  kern: W('times two has a kernel'),
  folgen: W('This has consequences'),
  zm1: W('Two times one is two'),
  kuerzen: W('Cancelling would claim'),
  darf: W('You may only cancel'),
  hier: W('Here, the difference'),
  woher: W('Where do the zero divisors'),
  schritte: W('Three steps of length two'),
  gilt: W('This is true on every clock'),
  kehrt: W('If the path of a number'),
  sieben: W('On the clock with seven'),
  jedeM: W('Every multiplication brings'),
  integ: W('A commutative ring without'),
  ganzen: W('The integers are'),
  schluss: W('A zero divisor folds'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
