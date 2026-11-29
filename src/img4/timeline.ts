// Zeitplan von MG-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['ist sie beides: bijektiv.', 1.4],
    ['und diese ist bijektiv.', 1.6],
    ['geteilt durch zwei.', 1.4],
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
  spalte: W('Im Gitter einer Abbildung'),
  zeilen: W('Jetzt zählen wir die Punkte'),
  zwei: W('Liegen in einer Zeile zwei'),
  inj: W('Kommt das nie vor'),
  surj: W('Ist dagegen keine Zeile leer'),
  bij: W('Liegt in jeder Zeile genau'),
  parabel: W('Bei der Normalparabel'),
  hoehe1: W('Auf Höhe eins'),
  hoeheM: W('auf Höhe minus eins'),
  weder: W('Diese Abbildung ist also weder'),
  fenster: W('Jetzt ändern wir nur das Fenster'),
  ziel: W('Nehmen wir als Zielmenge'),
  leeren: W('verschwinden die leeren Zeilen'),
  defi: W('Nehmen wir auch als Definitionsmenge'),
  links: W('verschwindet die linke Hälfte'),
  genau: W('Jetzt liegt in jeder Zeile genau'),
  formel: W('Dieselbe Formel'),
  beweis: W('Auch Beweise kann man'),
  injz: W('Injektiv zeigen heißt'),
  aus: W('Aus F von X eins'),
  surjz: W('Surjektiv zeigen heißt'),
  zweix: W('Bei zwei X plus drei'),
  spiegel: W('Zum Schluss spiegeln wir'),
  werden: W('Aus Zeilen werden Spalten'),
  nur: W('Eine Abbildung entsteht dabei nur'),
  umkehr: W('Umkehrbar heißt also bijektiv'),
  wurzel: W('Die gespiegelte halbe Parabel'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
