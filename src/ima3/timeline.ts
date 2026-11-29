// Zeitplan von MA-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['durch genau diesen Punkt.', 1.6],
    ['Die Lösung ist eins, zwei, drei.', 1.4],
    ['Es gibt keine Lösung.', 1.6],
  ],
  'MA-V3',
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
  // S1
  sys: W('Ein Gleichungssystem mit drei'),
  g1: W('X plus Y plus Z gleich sechs'),
  g2: W('zwei X plus Y minus Z'),
  g3: W('und X minus Y plus zwei Z'),
  ebene: W('Jede dieser Gleichungen beschreibt'),
  allen: W('Eine Lösung muss auf allen'),
  punkt: W('Hier treffen sie sich'),
  // S2
  gauss: W('Das Gauß-Verfahren ersetzt'),
  zuerst: W('Zuerst ziehen wir'),
  was: W('Was passiert dabei'),
  dreht: W('Sie dreht sich'),
  jeder: W('Jeder Punkt dieser Geraden'),
  keinX: W('Die neue Gleichung enthält kein X'),
  parallel: W('Ihre Ebene verläuft deshalb parallel'),
  // S3
  dritte: W('Jetzt die dritte Zeile minus'),
  auch: W('Auch die dritte Ebene dreht'),
  nichtBewegt: W('Der gemeinsame Punkt hat sich nicht'),
  jedeDrehung: W('Jede Drehung lief'),
  // S4
  zweiter: W('Im zweiten Schritt ziehen'),
  nochmal: W('Die dritte Ebene dreht sich noch einmal'),
  sieben: W('Ihre Gleichung lautet jetzt'),
  // S5
  ablesen: W('Ab hier liest man'),
  z3: W('Die waagerechte Ebene legt'),
  y2: W('In dieser Höhe schneidet'),
  x1: W('Die erste Ebene trifft'),
  loesung: W('Die Lösung ist eins, zwei, drei'),
  // S6
  veraendert: W('Die Gleichungen haben sich verändert'),
  gleich: W('Gleich geblieben ist'),
  rueck: W('Und weil man jeden Schritt'),
  // S7
  nichtImmer: W('Nicht immer treffen sich'),
  summe: W('Ist die dritte Gleichung die Summe'),
  nullNull: W('Gauß macht aus ihr die Zeile null gleich null'),
  wegfallen: W('Diese Ebene fällt weg'),
  groesser: W('Ist die rechte Seite dagegen'),
  prisma: W('Die drei Ebenen bilden ein Prisma'),
  nullEins: W('und Gauß liefert null gleich eins'),
  keine: W('Es gibt keine Lösung'),
  // S8
  regel: W('Eine Zeile plus ein Vielfaches'),
  vertauschen: W('Vertauschen und Multiplizieren'),
  bleibt: W('Die Lösungsmenge bleibt immer'),
  einfacher: W('Nur ihre Beschreibung'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
