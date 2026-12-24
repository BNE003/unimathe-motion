// Zeitplan von DE-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the area factor of the map.', 1.4],
    ['like a sheet of paper.', 1.4],
    ['the map cannot be undone.', 1.4],
  ],
  'DE-V1',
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
  matrix: W('The matrix A has'),
  para: W('It turns the unit'),
  flaeche: W('Its area is'),
  nicht: W("And it's not just"),
  kaestchen: W('Every cell of the grid'),
  figur: W('So a figure made of many'),
  faktor: W('The determinant is the area factor'),
  dreh: W('Now we slowly rotate'),
  kleiner: W('The area gets smaller'),
  nullL: W('and when both columns'),
  weiter: W('If we keep rotating'),
  minus: W('What does the minus'),
  vorher: W('Before, the way from'),
  jetzt: W('Now it goes clockwise'),
  blatt: W('The map has flipped the plane'),
  nullDet: W('When the determinant is zero'),
  punkte: W('different points land'),
  umkehr: W('and the map cannot be undone'),
  betrag: W('So the absolute value'),
  invert: W('And zero means'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
