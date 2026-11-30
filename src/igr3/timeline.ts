// Zeitplan von GR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die ganze Gruppe.', 1.4],
    ['heißt zyklisch.', 1.4],
    ['wie das nächste Video zeigt.', 1.4],
  ],
  'GR-V3',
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
  wir: W('Wir stehen auf der Uhr'),
  mit4: W('Mit Schrittweite vier'),
  nach3: W('Nach drei Schritten'),
  zahl: W('Die Zahl der Schritte'),
  vier3: W('Die Vier hat'),
  s6: W('Schrittweite sechs'),
  s3: W('Schrittweite drei ergibt'),
  s2: W('Schrittweite zwei ein'),
  s5: W('Und Schrittweite fünf'),
  fuenf: W('Fünf, zehn, drei'),
  erst12: W('Erst nach zwölf'),
  stern: W('Ein Stern, der'),
  erzeugt: W('Die Fünf erzeugt'),
  wieweit: W('Wie weit eine Schrittweite'),
  acht: W('Die Acht hat'),
  neun: W('Die Neun hat'),
  vielf: W('Man erreicht genau'),
  ordn: W('Die Ordnung ist also'),
  ganze: W('Die ganze Uhr erreicht'),
  eins: W('eins, fünf, sieben und elf'),
  zykl: W('Eine Gruppe, die von'),
  jeder: W('Jeder dieser Wege'),
  zweiP: W('Zwei Punkte des Dreiecks'),
  solche: W('Solche Teilmengen'),
  groessen: W('Ihre Größen hier'),
  lauter: W('Lauter Teiler'),
  zufall: W('Ein Zufall ist das nicht'),
  beim: W('Beim Dreieck aus dem'),
  dreh: W('Die Drehungen haben'),
  kein: W('Kein Element erreicht'),
  schluss: W('Die Ordnung eines Elements ist die'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
