// Zeitplan von GW-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['what happens exactly at one.', 1.4],
    ['The decisive word is every.', 1.4],
    ['disprove everything.', 1.4],
  ],
  'GW-V1',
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
  nimm: W('Take the function'),
  beiEins: W('At x equals one'),
  setz: W('Plug in numbers'),
  rechts: W('From the right'),
  beide: W('From both sides'),
  graph: W('The graph is'),
  stopfen: W('Now we plug'),
  drei: W('Three functions'),
  ihr: W('Their limit'),
  denn: W('Because the limit'),
  zu: W('It covers its'),
  naehe: W('What does nearby mean'),
  lauf: W('Walk to one'),
  wenn: W('If the function values'),
  jedes: W('The decisive'),
  warum: W('Why, this function'),
  rechner: W('a calculator'),
  scheint: W('The limit at zero seems'),
  stellen: W('But take the points'),
  auch: W('They run to zero'),
  schwingt: W('The graph oscillates'),
  zweiWege: W('Two paths to zero'),
  paar: W('A few values'),
  schluss: W('The limit at a describes'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
