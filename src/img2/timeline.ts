// Zeitplan von MG-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['a subset of every set.', 1.4],
    ['two to the N subsets.', 1.6],
    ['one with all three.', 1.4],
  ],
  'MG-V2',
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
  teil: W('A set A is a subset'),
  pruefen: W('We check this element'),
  gut: W('With two, four'),
  sechs: W('With two, six'),
  genuegt: W('and a single such'),
  leer: W('And the empty set?'),
  kein: W('It has no element'),
  deshalb: W("That's why it is a subset"),
  wieviele: W('How many subsets does'),
  schalter: W('Imagine a switch for every'),
  stellung: W('Every setting of the three'),
  aus: W('All off, that is'),
  einsdrei: W('One and three on'),
  raum: W('Now we turn every'),
  rechts: W('One to the right'),
  hinten: W('two to the back'),
  oben: W('three upwards'),
  ecke: W('Every subset becomes a corner'),
  acht: W('There are two times two'),
  hochn: W('With N elements'),
  kante: W('Every edge of the cube'),
  drehen: W("Let's rotate the cube"),
  ordnen: W('Then the corners are arranged'),
  weg: W('If a path leads'),
  potenz: W('The set of all subsets'),
  vergleich: W('And some of its elements'),
  hoehe: W('the set one and the set two'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
