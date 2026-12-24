// Zeitplan von KZ-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['For three plus four I, it is five.', 1.4],
    ['form a circle.', 1.4],
    ['the number we started with.', 1.4],
  ],
  'KZ-V3',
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
  spiegle: W('Reflect the number'),
  entsteht: W('You get one minus two I'),
  real: W('The real part stays'),
  ergaenzen: W('A number and its mirror'),
  summe: W('Their sum is two'),
  produkt: W('And their product?'),
  fuenf: W('so five'),
  auch: W('The product is real, too'),
  allg: W('In general, A plus B I'),
  pyth: W('This is Pythagoras'),
  betrag: W('This distance is called'),
  bei34: W('For three plus four I'),
  fehler: W('A common mistake'),
  zq: W('Here, Z squared is'),
  laenge: W('It also has length'),
  zzq: W('Z times Z bar, on'),
  mitB: W('The absolute value also'),
  zw: W('The absolute value of Z minus W'),
  kreis: W('All the points at'),
  teilen: W('Now for division'),
  letzten: W('In the last video'),
  was: W('So what is five plus I'),
  rezept: W('You know the recipe'),
  unten: W('The bottom is then'),
  oben: W('The top is five'),
  geteilt: W('Divided by two, that'),
  genau: W('Exactly the number we'),
  geom: W('Geometrically, the fraction'),
  malMinus: W('Times one minus I had'),
  malPlus: W('Times one plus I rotates'),
  durch2: W('Dividing by two'),
  allg2: W('In general, one over Z'),
  jedes: W('This exists for every Z'),
  schluss: W('With its mirror image, every'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
