// Zeitplan von FR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['two, five, eleven.', 1.4],
    ['without knowing the limit.', 1.4],
    ['bounded gives convergent.', 1.4],
  ],
  'FR-V3',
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
  gesucht: W('We are looking for'),
  heron: W('For this, Heron'),
  quadratM: W('A square with this area'),
  beginne: W('Start with a rectangle'),
  zuLang: W('It is too long'),
  nimm: W('As the new length'),
  damit: W('To keep the area'),
  wieder: W('Repeat this'),
  fuenfh: W('then five hundred'),
  werden: W('The rectangles become'),
  stellen: W('and the number of correct'),
  konv: W('Does this sequence converge?'),
  neue: W('The new length is the mean'),
  bleibt: W('And it always stays'),
  breite: W('The width grows starting'),
  faellt: W('The sequence decreases and'),
  eine: W('A sequence that only'),
  sieK: W('It converges, and we'),
  vorsicht: W('But be careful'),
  schacht: W('On the number line, the'),
  amEnde: W('In the end, exactly'),
  wer: W('If you only know'),
  will: W('The sequence wants'),
  reell: W('The real numbers have no holes'),
  voll: W('This is called completeness'),
  jetzt: W('Now the rule itself'),
  wenn: W('If the sequence tends'),
  mittel: W('So A is the mean'),
  daraus: W('It follows that A squared'),
  imBild: W('In the picture, this'),
  reihen: W('The order is important'),
  nimmV: W('Take the rule'),
  dieselbe: W('The same calculation'),
  aberF: W('But the sequence runs'),
  gar: W("It doesn't converge at all"),
  fix: W('The fixed-point equation only'),
  schluss: W('First show convergence, then'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
