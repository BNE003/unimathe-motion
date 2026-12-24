// Zeitplan von KZ-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['two hundred and twenty-five degrees.', 1.4],
    ['stretches it by the absolute value of Z.', 1.4],
    ['expand and compare.', 1.4],
  ],
  'KZ-V4',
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
  einen: W('You can describe a point'),
  koord: W('By its coordinates'),
  oder: W('Or by length and angle'),
  eins: W('One plus I has length'),
  polar: W('This is the polar form'),
  falle: W('There is a trap'),
  minus: W('Minus one minus I has'),
  arcus: W('The arctangent gives'),
  skizze: W('A sketch shows'),
  malZ: W('What does times Z do'),
  zweite: W('In the second video'),
  schickt: W('Times Z sends one'),
  quadrat: W('The unit square becomes'),
  weil: W('Because you may expand'),
  dreht: W('Times Z rotates the whole'),
  regel: W('From this follows the most'),
  beim: W('In multiplication, the lengths'),
  z1: W('One plus I has length', 1),
  w1: W('One plus root three I'),
  prod: W('The product has length'),
  ausm: W('If you expand it'),
  nebenbei: W('Along the way'),
  zwei: W('Multiply two arrows'),
  real: W('The real part of the product'),
  winkelAdd: W('In multiplication, angles add'),
  darum: W("That's why the arrow"),
  woher: W('Where the E comes'),
  grenz: W('The number E to the X is'),
  setze: W('For X, substitute'),
  jeder: W('Every factor is then'),
  er: W('It rotates a little'),
  nSolche: W('N such steps'),
  endet: W('The path ends at'),
  eiPi: W('E to the I pi is minus one'),
  schluss: W('Multiplying means rotating and stretching. The'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
