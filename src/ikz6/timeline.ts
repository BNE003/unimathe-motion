// Zeitplan von KZ-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz6-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['then so is Z bar.', 1.4],
    ['here at Z equals one.', 1.4],
    ['the fundamental theorem of algebra.', 1.4],
  ],
  'KZ-V6',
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
  parabel: W('The parabola X squared'),
  keine: W('It has no real root'),
  formel: W('The quadratic formula'),
  komplex: W('In the complex numbers, this'),
  null: W('The roots are minus'),
  beiden: W('The two of them'),
  zufall: W('That is no coincidence'),
  hat: W('If a polynomial has'),
  ist: W('If Z is a root'),
  frage: W('Now the big question'),
  gauss: W('Carl Friedrich Gauss'),
  nimm: W('Take the polynomial'),
  lass: W('Let Z run on'),
  winzig: W('For a tiny circle'),
  umrundet: W('It does not go around'),
  gross: W('For a large circle'),
  dreimal: W('The image goes around'),
  laesst: W('If you let the circle'),
  keiner: W('No laps turn'),
  dazw: W('In between, the curve'),
  moment: W('At this moment'),
  dort: W('That is where a root'),
  abspalt: W('Once a root is found'),
  uebrig: W('What remains is'),
  zerfaellt: W('In this way, every'),
  fund: W('This is the fundamental'),
  erinnerst: W('Do you remember'),
  hatte: W('It had no real'),
  inC: W('In the complex numbers, it has'),
  eigen: W('The eigenvalue I is'),
  schluss: W('In the complex numbers, every'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
