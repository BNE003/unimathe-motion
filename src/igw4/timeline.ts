// Zeitplan von GW-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['not a result but a task.', 1.4],
    ['is simply one.', 1.4],
    ['half as fast as x.', 1.4],
  ],
  'GW-V4',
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
  setzt: W('If you plug two'),
  viele: W('Many people'),
  falsch: W('Both are wrong'),
  schau: W('Look at three'),
  alle: W('All three are'),
  erste: W('The first tends'),
  kommt: W('It depends'),
  auftrag: W('Zero over zero is not'),
  w1: W('First tool'),
  beide: W('The numerator and the denominator become'),
  ringe: W('From the lesson on rings'),
  faktor: W('x squared minus four is'),
  nach: W('After cancelling'),
  erlaubt: W('Cancelling is allowed'),
  sonst: W('Everywhere else'),
  w2: W('Second tool'),
  nichts: W('Nothing can'),
  erw: W('Expand with the sum'),
  binom: W('By the difference'),
  bleibt: W('What remains is'),
  halb: W('So the numerator vanishes'),
  w3: W('Third tool'),
  sinus: W('Sine of one over x has'),
  aber: W('But it stays'),
  malx: W('So, times x'),
  trichter: W('This funnel'),
  null: W('The limit is zero'),
  produkt: W('You must not use'),
  schluss: W('Zero over zero means'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
