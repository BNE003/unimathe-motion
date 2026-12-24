// Zeitplan von LA-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['exactly as they are.', 1.4],
    ['three, zero, zero, one.', 1.4],
    ['a lesson of their own.', 1.4],
  ],
  'LA-V4',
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
  hier: W('Here is the map'),
  gewohnt: W('In the usual grid'),
  kippen: W('the square gets slanted'),
  brille: W("Let's look through a different"),
  erstaunlich: W('Now something surprising'),
  lb1: W('Lines in the direction of B one'),
  lb2: W('Lines in the direction of B two'),
  koord: W('In these coordinates, the same'),
  diag: W('Its matrix is three'),
  umrechnen: W('How do we convert'),
  tm: W('The matrix T, with'),
  wirkt: W('Then A acts'),
  zurueck: W('After that, T to'),
  zusammen: W('Together, this is'),
  bsp: W('An example'),
  liegt: W('is at three, one'),
  schickt: W('A sends it'),
  inB: W('In B-coordinates, that is six'),
  nicht: W('The map has not changed'),
  aehnlich: W('Matrices that are related'),
  eigen: W('And directions that are only'),
  gut: W('So a well-chosen basis'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
