// Zeitplan von GR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the whole group.', 1.4],
    ['is called cyclic.', 1.4],
    ['as the next video shows.', 1.4],
  ],
  'GR-V3',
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
  wir: W('We stand at zero'),
  mit4: W('With step size four'),
  nach3: W('After three steps'),
  zahl: W('The number of steps'),
  vier3: W('On this clock, four'),
  s6: W('Step size six'),
  s3: W('Step size three gives'),
  s2: W('step size two a'),
  s5: W('And step size five'),
  fuenf: W('Five, ten, three'),
  erst12: W('Only after twelve'),
  stern: W('A star that'),
  erzeugt: W('Five generates'),
  wieweit: W('How far a step size'),
  acht: W('Eight shares'),
  neun: W('Nine has the'),
  vielf: W('You reach exactly'),
  ordn: W('So the order is'),
  ganze: W("That's why you reach"),
  eins: W('one, five, seven and eleven'),
  zykl: W('A group that is'),
  jeder: W('Each of these paths'),
  zweiP: W('Two points of the triangle'),
  solche: W('Such subsets'),
  groessen: W('Their sizes here'),
  lauter: W('All of them divisors'),
  zufall: W('That is no coincidence'),
  beim: W('For the triangle from'),
  dreh: W('The rotations have'),
  kein: W('No element reaches'),
  schluss: W('The order of an element is the'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
