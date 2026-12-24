// Zeitplan von DR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['there is no extremum.', 1.4],
    ['an inflection point.', 1.4],
    ['without an inflection point.', 1.4],
  ],
  'DR-V3',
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
  fahr: W('Drive along the'),
  links: W('On the left it'),
  traegt: W('If you plot these'),
  wo: W('Where the derivative is'),
  nullst: W('At the zeros'),
  mEins: W('At minus one, the'),
  tief: W('a minimum'),
  aber: W('But a horizontal'),
  x3: W('x cubed has'),
  abl3: W('The derivative three'),
  ohne: W('Without a sign'),
  zweite: W('The second derivative measures'),
  fahrrad: W('Imagine you'),
  neg: W('Where the second derivative is'),
  pos: W('Where it is positive'),
  sechs: W('For x cubed minus three x, the'),
  linksVon: W('To the left of zero'),
  urspr: W('At the origin'),
  x4: W('x to the four'),
  schluss: W('The first derivative'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
