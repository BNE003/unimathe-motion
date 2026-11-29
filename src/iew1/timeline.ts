// Zeitplan von EW-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iew1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['zeichnen eine Ellipse.', 1.6],
    ['auf derselben Geraden wie V.', 1.4],
    ['die Achsen der Ellipse.', 1.4],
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
  matrix: W('Hier ist die Matrix A'),
  kreis: W('Wir lassen einen Pfeil'),
  wohin: W('wohin A ihn schickt'),
  meistens: W('Meistens zeigt das Bild'),
  voraus: W('Mal läuft es voraus'),
  ellipse: W('Und die Spitzen aller'),
  holt: W('Aber an manchen Stellen'),
  r11: W('In Richtung eins, eins'),
  drei: W('und ist dreimal so lang'),
  r_11: W('In Richtung minus eins'),
  gegen: W('Auf der Gegenseite'),
  formel: W('Für solche Pfeile gilt'),
  namen: W('V heißt Eigenvektor'),
  gerade: W('Auf der Geraden durch V'),
  hier: W('hier mit drei und mit eins'),
  achsen: W('Und genau diese beiden'),
  nicht: W('Nicht jede Matrix'),
  dreh: W('Eine Drehung um neunzig'),
  nie: W('Das Bild holt den Pfeil nie'),
  fazit: W('Eigenvektoren sind also'),
  stark: W('Und Eigenwerte sagen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
