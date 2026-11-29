// Zeitplan von DE-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Flächenfaktor der Abbildung.', 1.4],
    ['wie ein Blatt Papier.', 1.4],
    ['lässt sich nicht umkehren.', 1.4],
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
  matrix: W('Die Matrix A hat'),
  para: W('Sie macht aus dem'),
  flaeche: W('Seine Fläche ist'),
  nicht: W('Und nicht nur das Quadrat'),
  kaestchen: W('Jedes Kästchen des Gitters'),
  figur: W('Eine Figur aus vielen'),
  faktor: W('Die Determinante ist der Flächenfaktor'),
  dreh: W('Jetzt drehen wir die zweite'),
  kleiner: W('Die Fläche wird kleiner'),
  nullL: W('und wenn beide Spalten'),
  weiter: W('Dreht man weiter'),
  minus: W('Was bedeutet das Minus'),
  vorher: W('Vorher führte der Weg'),
  jetzt: W('Jetzt führt er im Uhrzeigersinn'),
  blatt: W('Die Abbildung hat die Ebene'),
  nullDet: W('Bei Determinante null liegt'),
  punkte: W('verschiedene Punkte landen'),
  umkehr: W('und die Abbildung lässt sich nicht'),
  betrag: W('Der Betrag der Determinante'),
  invert: W('Und null heißt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
