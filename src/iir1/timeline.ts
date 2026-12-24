// Zeitplan von IR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the graph is curved?', 1.2],
    ['with eight.', 1.3],
    ['which goes to zero.', 1.4],
  ],
  'IR-V1',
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
  auto: W('A car drives at'),
  zwei: W('That is two hundred'),
  drei: W('If the velocity grows'),
  krumm: W('But what if'),
  zerlege: W('Split the time'),
  jedem: W('In each piece'),
  probier: W('Try it with'),
  vier: W('With four strips'),
  summe: W('Their sum is'),
  acht: W('With eight strips'),
  sechz: W('with sixteen'),
  rechts: W('If you measure at'),
  r4: W('three point seven'),
  r8: W('three point one'),
  wahr: W('The true area'),
  luecke: W('How big is'),
  schieb: W('If you push all'),
  saeule: W('It is as'),
  halb: W('If you halve the'),
  klemm: W('The lower sum and'),
  acht3: W('meet at'),
  grenz: W('This limit is'),
  zeichen: W('The symbol is'),
  dx: W('and d x'),
  schluss: W('The integral is not a'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
