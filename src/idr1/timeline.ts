// Zeitplan von DR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['is not a tangent.', 1.4],
    ['becomes a straight line.', 1.4],
    ["can't jump.", 1.4],
  ],
  'DR-V1',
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
  schule: W('In school, you'),
  weder: W('That is neither'),
  tan3: W('The tangent to'),
  senk: W('And the vertical'),
  was: W('So what is a'),
  nimm: W('Take x squared'),
  sek: W('A secant through'),
  fuerH: W('For h equal'),
  laesst: W('If you let h'),
  grenz: W('This limiting position is'),
  zweites: W('There is a second'),
  vergr: W('Magnify the graph'),
  zehn: W('At ten times'),
  diffb: W('Differentiable means'),
  betrag: W('For the absolute value of'),
  egal: W('No matter how far'),
  rechts: W('From the right, the'),
  stetig: W('The absolute value is'),
  umg: W('Conversely, every'),
  schluss: W('A tangent is the'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
