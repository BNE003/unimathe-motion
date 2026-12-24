// Zeitplan von LG-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['not just for this picture.', 1.4],
    ['N squared is odd.', 1.4],
    ['So the assumption was false.', 1.4],
  ],
  'LG-V5',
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
  def: W('A proof begins'),
  gerade: W('Even means'),
  punkte: W('Laid out as dots'),
  ungerade: W('With an odd number, one'),
  satz: W('Theorem: if N is even'),
  direkt: W('A direct proof'),
  zweik: W('N is two K.'),
  quadrat: W('Then N squared is a square'),
  zerfaellt: W('and it splits'),
  also: W('So N squared is even'),
  jedes: W('and this is true for every K'),
  umkehr: W('The converse, if N'),
  kontra: W('Instead, we show'),
  zweikp: W('An odd N is'),
  besteht: W('Its square consists'),
  paart: W('If you pair everything'),
  nqu: W('N squared is odd'),
  damit: W('With this, we prove'),
  angen: W('Suppose the square'),
  pq: W('Then P squared'),
  pger: W('and by our theorem'),
  setzt: W('If you substitute'),
  bruch: W('A reduced fraction in which'),
  annahme: W('So the assumption'),
  warum: W('Why all the effort'),
  ausdruck: W('The expression N squared'),
  vierzig: W('Forty hits'),
  doch: W('But for N equal to forty'),
  istq: W('and that is forty-one times'),
  keineP: W('A square, not a prime'),
  finden: W('Examples help with finding'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
