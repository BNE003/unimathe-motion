// Zeitplan von RI-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['a homomorphism of addition.', 1.4],
    ['reflecting twice changes nothing.', 0.8],
    ['would be broken.', 1.4],
  ],
  'RI-V1',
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
  auf: W('On the number line, plus'),
  plus3: W('Plus three shifts'),
  mal2: W('Times two, on'),
  jede: W('Every number moves'),
  eins: W('One lands on'),
  null: W('and zero stays'),
  was: W('What connects the two'),
  lege: W('Put the arrows'),
  fuenf: W('They end at five'),
  strecke: W('Now stretch everything'),
  aus: W('The arrows become four'),
  erst: W('Adding first and then'),
  distr: W('This is exactly what'),
  homo: W('times A is a homomorphism'),
  folgt: W('And several things'),
  npn: W('Zero plus zero is zero'),
  nach: W('After stretching, this'),
  laenge0: W('Only an arrow'),
  zweitens: W('Second, an arrow'),
  amb: W('A times minus B is'),
  m1: W('Now times minus one'),
  muss: W('This movement has to'),
  weil: W('Because every integer'),
  spiegel: W('This is the reflection'),
  landet: W('And minus one lands'),
  mmp: W('Minus times minus is plus, because'),
  m2: W('Times minus two means'),
  m3: W('Minus three is reflected'),
  waere: W('What if minus'),
  fielen: W('Then one and minus one'),
  epm: W('One plus minus one is zero'),
  einzeln: W('But if you calculate'),
  kaputt: W('The distributive law would'),
  nichts: W('None of this depends'),
  benutzt: W('All we used is'),
  deshalb: W("That's why zero times"),
  schluss: W('The distributive law turns every'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
