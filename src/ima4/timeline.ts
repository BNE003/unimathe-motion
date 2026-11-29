// Zeitplan von MA-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['A hoch minus eins mal B.', 1.6],
    ['unendlich viele Lösungen.', 1.4],
    ['und der Rang ist eins.', 1.4],
  ],
  'MA-V4',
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
  zurueck: W('Zurück zu unserem'),
  spaltenA: W('Die Matrix A hat'),
  verformt: W('Als Abbildung verformt'),
  e1: W('E eins landet'),
  e2: W('E zwei auf der zweiten'),
  gitter: W('und das ganze Gitter folgt'),
  // S2
  frage: W('Die Gleichung A mal X'),
  welcher: W('Welcher Punkt landet'),
  ablesen: W('Im verformten Gitter'),
  stufen: W('Fünf, sieben liegt eins Komma sechs'),
  zweite: W('und eins Komma acht Schritte'),
  dieselben: W('Es sind dieselben Zahlen'),
  // S3
  rueck: W('Um X zu finden'),
  zieht: W('Das Gitter zieht sich zurück'),
  ankommt: W('bis er bei eins Komma sechs'),
  inverse: W('Auch diese Rückwärts-Abbildung'),
  formel: W('Mit der Formel für'),
  also: W('Also ist X gleich'),
  // S4
  nicht: W('Das klappt nicht'),
  qSp: W('Die Matrix Q hat'),
  doppelt: W('Die zweite Spalte ist das Doppelte'),
  quetscht: W('Q quetscht deshalb'),
  // S5
  neben: W('Liegt B neben dieser'),
  keine: W('Die Gleichung Q mal X gleich B hat keine'),
  auf: W('Liegt B auf der Geraden'),
  viele: W('landen dort viele Punkte'),
  punkte: W('zwei, null, ebenso'),
  gerade: W('und jeder Punkt auf der Geraden'),
  unendlich: W('Es gibt unendlich viele'),
  // S6
  rueckQ: W('Rückwärts abspielen kann man das nicht'),
  woher: W('Vom Punkt zwei, vier'),
  keineInv: W('Q hat keine Inverse'),
  grund: W('Der Grund ist derselbe'),
  rang: W('und der Rang ist eins'),
  // S7
  beiA: W('Bei A dagegen'),
  invertierbar: W('Invertierbar heißt'),
  genau: W('Dann landet bei jedem B'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
