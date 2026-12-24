// Zeitplan von LA-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['at the same point, four, two.', 1.4],
    ['so the shift is not linear.', 1.4],
    ['equals zero is not enough.', 1.4],
  ],
  'LA-V1',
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
  def: W('A map is called linear'),
  add: W('Adding first and then'),
  strecken: W('And you may stretch'),
  frage: W('How can you tell'),
  f: W("Let's take the map F"),
  uv: W('And two arrows'),
  para: W('They span a parallelogram'),
  nach: W('After the map, F of U'),
  diag: W('Its diagonal is exactly'),
  beide: W('Both ways end'),
  gitter: W('The same happens in'),
  summe: W('Every grid point is'),
  linien: W("That's why the grid lines"),
  ursprung: W('And the origin stays'),
  shift: W('Now a shift by one'),
  wandert: W('The lines stay straight'),
  nichtLin: W('F of zero is not zero'),
  biege: W('And what about this map?'),
  spalte: W('It keeps every point'),
  krumm: W('The origin stays fixed'),
  vorher: W('If we stretch U'),
  danach: W('If we stretch afterwards'),
  reicht: W('So F of zero equals zero'),
  bild: W('In the picture, linear'),
  wer: W('Then, if you know'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
