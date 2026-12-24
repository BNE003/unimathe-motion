// Zeitplan von EW-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iew1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['trace out an ellipse.', 1.6],
    ['on the same line as V.', 1.4],
    ['the axes of the ellipse.', 1.4],
  ],
  'EW-V1',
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
  matrix: W('Here is the matrix A'),
  kreis: W('We let an arrow'),
  wohin: W('where A sends it'),
  meistens: W('Most of the time'),
  voraus: W('Sometimes it runs ahead'),
  ellipse: W('And the tips of all'),
  holt: W('But in some places'),
  r11: W('In the direction one, one'),
  drei: W('and it is three times as long'),
  r_11: W('In the direction minus one'),
  gegen: W('On the opposite side'),
  formel: W('For such arrows'),
  namen: W('V is called an eigenvector'),
  gerade: W('On the line through V'),
  hier: W('here by three and by one'),
  achsen: W('And exactly these two'),
  nicht: W('Not every matrix'),
  dreh: W('A rotation by ninety'),
  nie: W('The image never catches'),
  fazit: W('So eigenvectors are'),
  stark: W('And eigenvalues say'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
