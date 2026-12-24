// Zeitplan von GR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the picture behind it is simple.', 1.4],
    ['Twelve is four times three.', 1.4],
    ['are called cosets.', 1.4],
  ],
  'GR-V4',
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
  kann: W('Can this clock'),
  dreieck: W('Can the triangle'),
  antwort: W('The answer is'),
  nimm: W('Take the subgroup'),
  versch: W('Shift it by one'),
  daraus: W('It becomes one'),
  um2: W('Shifted by two'),
  um3: W('by three it gives'),
  vier: W('Four copies'),
  zusammen: W('and together every'),
  zwoelf: W('Twelve is four'),
  kein: W('This is no stroke'),
  erstens: W('First, every copy'),
  denn: W('because shifting can'),
  zweitens: W('Second, two copies'),
  um5: W('If you shift by five'),
  teilen: W('If two copies share'),
  also: W('So the copies divide'),
  groesse: W('The size of the group is'),
  deshalb: W("That's why the size of every"),
  lagr: W("This is Lagrange's"),
  neben: W('The shifted copies'),
  beim: W('For the triangle, it'),
  dreh: W('The rotations form'),
  einzige: W('Its only other'),
  sechs23: W('Six is two times three'),
  nicht: W('The subgroup of doing nothing'),
  sechs32: W('Six is three times two'),
  vierE: W('A subgroup with four'),
  folgt: W('It also follows'),
  weg: W('because its path'),
  prim: W('And if the size of a group'),
  zykl: W('It is cyclic'),
  schluss: W('Subgroups divide the group into'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
