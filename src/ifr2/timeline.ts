// Zeitplan von FR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['look more closely.', 1.4],
    ['The fraction tends to three.', 1.4],
    ['plus the root of n.', 1.4],
  ],
  'FR-V2',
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
  drei: W('Three fractions'),
  unendl: W('Infinity over infinity, you'),
  erster: W('But the first tends'),
  zweiter: W('the second to zero'),
  dritter: W('and the third grows'),
  keine: W('Infinity over infinity is not'),
  imErsten: W('In the first fraction'),
  zehn: W('For n equal to ten'),
  stoeren: W('The twenty and the five'),
  tausend: W('For n equal to a thousand'),
  staerkste: W('The strongest term wins'),
  darum: W("That's why you divide"),
  oben: W('The top becomes three'),
  bruch: W('The fraction tends to three'),
  minus: W('Infinity minus infinity is'),
  wurzel: W('The root of n plus one minus'),
  quadrat: W('A square with area one hundred'),
  soll: W('If the area is to grow'),
  laenge: W('It is about twenty'),
  genau: W('This width is exactly'),
  zehnT: W('For area ten thousand'),
  diff: W('The difference goes to zero'),
  rech: W('To calculate it'),
  dritte3: W('The third competition'),
  basis: W('The base goes to one'),
  expo: W('The exponent goes to infinity'),
  wer: W('Who wins?'),
  euro: W('Think of one euro'),
  einmal: W('With interest paid'),
  halb: W('Twice a year'),
  monat: W('Monthly'),
  taeglich: W('daily two euros'),
  mehr: W('It never gets any'),
  euler: W("The sequence tends to Euler's"),
  keineS: W('Neither side wins'),
  schluss: W('Infinity over infinity, infinity minus'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
