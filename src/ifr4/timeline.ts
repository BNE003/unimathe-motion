// Zeitplan von FR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['you get two.', 1.4],
    ['another way of writing one.', 1.4],
    ['as far as you like.', 1.4],
  ],
  'FR-V4',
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
  was: W('What is it supposed'),
  man: W('You add them one after'),
  halbV: W('One half, plus one quarter'),
  diese: W('These intermediate results are'),
  abst: W('The distance to one'),
  part: W('The partial sums converge to one'),
  geo: W('For the geometric series, there'),
  nenne: W('Call its sum S'),
  sIst: W('S is one plus Q'),
  nimmE: W('Take away the one'),
  rest: W('The rest is Q times'),
  aus: W('From S equals one plus'),
  fuerQ: W('For Q equal to one half'),
  mach: W('Do the same with Q'),
  unsinn: W('That is nonsense'),
  kurz: W('The shortcut assumes'),
  fehler: W('This is the same mistake'),
  zwischen: W('For Q between minus one'),
  auch: W('Zero point nine recurring is'),
  nachN: W('After n nines'),
  dieser: W('This distance becomes'),
  also: W('So the limit is one'),
  reicht: W('So is it enough'),
  stapel: W('Stack building blocks'),
  oberste: W('The top one may'),
  viertel: W('the one below it'),
  sechstel: W('the third by one sixth'),
  ganze: W('The whole overhang'),
  schon: W('With just four blocks'),
  mit31: W('With thirty-one blocks'),
  mit227: W('with two hundred and twenty'),
  genug: W('With enough blocks'),
  warum: W('Why? Collect'),
  drittel: W('One third plus one quarter is more'),
  fuenftel: W('one fifth to one eighth'),
  unendl: W('Infinitely many groups'),
  harm: W('The harmonic series diverges'),
  schluss: W('An infinite sum is the limit'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
