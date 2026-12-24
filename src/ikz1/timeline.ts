// Zeitplan von KZ-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the formula fails.', 1.4],
    ['It works.', 1.2],
    ['at a perfectly ordinary number.', 1.4],
  ],
  'KZ-V1',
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
  kurve: W('The curve X cubed'),
  eine: W('One solution of the equation'),
  vier: W('four cubed is'),
  formel: W('In the sixteenth century'),
  bei6: W('For X cubed equals six'),
  unsere: W('For our equation'),
  keine: W('A real number whose'),
  ausger: W('For an equation with three'),
  bomb: W('Rafael Bombelli'),
  elf: W('He wrote the square'),
  heute: W('Today we call'),
  sonst: W('Otherwise, you calculate'),
  verlangt: W('The formula asks'),
  probiert: W('Bombelli tried'),
  quadrat: W('Squared, that gives'),
  also34: W('so three plus four I'),
  nochmal: W('Once more times two'),
  also211: W('so two plus eleven I'),
  passt: W('It works.'),
  genauso: W('In the same way'),
  addiert: W('The formula adds'),
  heben: W("the I's cancel"),
  genau: W('Exactly the solution'),
  weg: W('The path led'),
  soEnt: W('This is how the complex'),
  aHeisst: W('A is called the real'),
  vorsicht: W('Careful: the imaginary'),
  teil: W('Addition is done part'),
  multi: W('Multiplication is done by'),
  undDie: W('And the two other'),
  fuenft: W("You'll see how"),
  schluss: W('With I, you calculate as usual'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
