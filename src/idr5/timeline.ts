// Zeitplan von DR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['shoots far away.', 1.4],
    ['so one.', 1.4],
    ["don't go through zero at all.", 1.4],
  ],
  'DR-V5',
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
  unter: W('Under the magnifying glass, a'),
  erste: W('The first: approximations'),
  wurzel: W('The square root of four'),
  tang: W('The tangent to'),
  geht: W('If you go zero'),
  naeh: W('The approximation two'),
  zweite: W('The second: zeros'),
  newton: W("Newton's method lays"),
  vonDort: W('From there the'),
  fuerX: W('For x squared'),
  heron: W('This is exactly'),
  zahl: W('The number of'),
  vorsicht: W('But be careful'),
  dritte: W('The third: limits'),
  zaehler: W('Let the numerator'),
  lupe2: W('Under the magnifying glass, both'),
  quot: W('Their quotient is'),
  regel: W("This is L'Hôpital's rule"),
  sinus: W('Sine x over'),
  gilt: W('But the rule'),
  beiX: W('For x plus'),
  trotz: W('If you differentiate anyway'),
  falsch: W('Wrong, because under'),
  schluss: W('Approximation, zero, limit'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
