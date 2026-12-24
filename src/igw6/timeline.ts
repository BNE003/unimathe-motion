// Zeitplan von GW-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw6-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['not on the whole picture.', 1.4],
    ['of the two curves.', 1.4],
    ['closes it.', 1.4],
  ],
  'GW-V6',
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
  eine: W('A function is called'),
  drei: W('This contains'),
  fw: W('Does the function value'),
  loch: W('At the hole'),
  gw: W('Does the limit exist'),
  sprung: W('At the jump'),
  gleich: W('Do the two agree'),
  versetzt: W('At the displaced'),
  alle: W('Only if all'),
  oft: W('You often hear'),
  einsx: W("One over x can't"),
  jeder: W('At every point'),
  nullG: W("Zero doesn't belong"),
  stelle: W('You check continuity'),
  warum: W('Why is continuity'),
  wand: W('On Monday, a hiker'),
  dienstag: W('On Tuesday'),
  ort: W('Is there a place'),
  zeichne: W('Draw both days'),
  montag: W("Monday's curve"),
  zwei: W('Two curves without'),
  satz: W('This is exactly'),
  hier: W('Here, the function'),
  beide: W('Both conditions'),
  mitSprung: W('With a jump'),
  rat: W('And on the rational'),
  faellt: W('The curve falls'),
  voll: W('Only the completeness'),
  nur: W('The theorem only says'),
  wo: W('Where it is, bisection'),
  poly: W('x cubed plus'),
  mitte: W('In the middle'),
  b075: W('At zero point seven'),
  jedS: W('Every step'),
  zehn: W('After ten steps'),
  schluss: W('A continuous function on'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
