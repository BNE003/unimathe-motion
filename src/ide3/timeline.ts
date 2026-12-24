// Zeitplan von DE-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['with height four thirds.', 1.4],
    ['the same volume as before.', 1.4],
    ['determinant of the matrix is four.', 1.4],
  ],
  'DE-V3',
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
  raum: W('In space, three columns'),
  matrix: W('The matrix with the columns'),
  volumen: W('How large is its volume'),
  regel: W('We use the same rule'),
  geschert: W('The box is only sheared'),
  zuerst: W('First, we subtract half'),
  ebene: W('Both now lie'),
  dann: W('Then we subtract one third'),
  oben: W('Now it points straight'),
  weitere: W('With further shears'),
  quader: W('The slanted box has become'),
  vol: W('Its volume is two times'),
  det: W('The determinant of the matrix is four'),
  bild: W('This is Gaussian elimination'),
  vertausch: W('Only swaps flip'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
