// Zeitplan von RI-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['one is never hit.', 1.4],
    ['neither a unit nor a zero divisor.', 1.4],
    ['can be reversed here.', 1.4],
  ],
  'RI-V3',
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
  m5: W('Times five reflects the clock with'),
  ruck: W('This movement can be'),
  fxf: W('Five times five is'),
  m2: W('Times two, on'),
  bei2: W('Two arrows arrive'),
  wohin: W('Where should'),
  nie: W('And one is never'),
  einheit: W('An element A for which'),
  genuegt: W('For that, it is enough'),
  istAB: W('If A times B equals one'),
  uhr: W('On a clock, folding'),
  sechs: W('Six hours send'),
  faellt: W('If no arrow'),
  deshalb: W("That's why on a clock"),
  gerade: W('On the number line, this'),
  m2z: W('There, times two lets'),
  zwei: W('In the integers, two'),
  welche: W('Which numbers are units'),
  trifft: W('Times A hits exactly'),
  vielf: W('These are the multiples'),
  eins1: W('One is only among'),
  einh: W('So the units are'),
  was: W('What generated the whole'),
  inv: W('The inverse lies'),
  mit7: W('With step size seven'),
  sxs: W('Seven times seven is'),
  gross: W('On large clocks'),
  gruppe: W('The units form a group'),
  zwei2: W('Two reversible movements'),
  u7: W('On the clock with seven hours'),
  teilen: W('There you can divide'),
  koerper: W('A commutative ring like this'),
  schluss: W('For a unit, multiplying'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
