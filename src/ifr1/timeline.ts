// Zeitplan von FR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the same as arbitrarily close.', 1.4],
    ['nor avoids zero.', 1.4],
    ['always a largest one.', 1.4],
  ],
  'FR-V1',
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
  aus: W('You know the game'),
  gewinnst: W('If you win against'),
  aberWas: W('But what does that'),
  erste: W('The first:'),
  einsN: W('One over n gets closer'),
  aberAuch: W('but also to minus one'),
  abstand: W('The distance to minus one'),
  schrumpft: W('It shrinks with every'),
  inEinen: W('Not a single term'),
  immerN: W('Closer and closer is not'),
  zweite: W('The second:'),
  schau: W('Look at this sequence'),
  springt: W('It keeps jumping'),
  trotz: W('Still, it eventually'),
  konv: W('It converges, although'),
  ende: W('All that counts is'),
  ersetze: W('Replace the first'),
  amGw: W("That doesn't change"),
  eig: W('Convergence is a property'),
  daraus: W('It also follows'),
  abEinem: W('From some N on'),
  wie: W('How do you find N?'),
  nimm: W('Take the sequence'),
  ihr: W('Its distance to two'),
  dasIst: W('This is a sequence again'),
  statt: W('Instead of solving'),
  fuenf: W('Five over n plus three is less'),
  fuerEps: W('For epsilon equal to zero'),
  kleinste: W('The smallest possible'),
  aber: W('But in the game'),
  schluss: W('A sequence converges if it'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
