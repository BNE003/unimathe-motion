// Zeitplan von MG-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['it is both: bijective.', 1.4],
    ['and this one is bijective.', 1.6],
    ['divided by two.', 1.4],
  ],
  'MG-V4',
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
  spalte: W('In the grid of a mapping'),
  zeilen: W('Now we count the points'),
  zwei: W('If there are two points'),
  inj: W('If this never happens'),
  surj: W('If, on the other hand'),
  bij: W('If there is exactly one point'),
  parabel: W('For the standard parabola'),
  hoehe1: W('At height one'),
  hoeheM: W('at height minus one'),
  weder: W('So this mapping is neither'),
  fenster: W('Now we change only the window'),
  ziel: W('If we take only the numbers'),
  leeren: W('the empty rows disappear'),
  defi: W('If we also take only'),
  links: W('the left half disappears'),
  genau: W('Now there is exactly one'),
  formel: W('The same formula'),
  beweis: W('You can read proofs'),
  injz: W('Proving injective means'),
  aus: W('From F of X one'),
  surjz: W('Proving surjective means'),
  zweix: W('For two X plus three'),
  spiegel: W('Finally, we reflect'),
  werden: W('Rows become columns'),
  nur: W('This only gives a mapping'),
  umkehr: W('So invertible means bijective'),
  wurzel: W('The reflected half parabola'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
