// Zeitplan von MA-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur drei Denkpausen: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['eins Komma sechs und eins Komma acht.', 1.6],
    ['lösen beide Bilder.', 1.4],
    ['jedes B erreichbar.', 1.4],
  ],
  'MA-V1',
);
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3,

  // S1 Zeilenbild
  sys: W('Hier ist unser'),
  geraden: W('liegen auf einer Geraden'),
  lineI: W('Die erste Gleichung ergibt'),
  lineII: W('die zweite diese hier'),
  loesung: W('Eine Lösung muss'),
  schnitt: W('Sie ist ihr Schnittpunkt'),
  // S2 Probieren
  probier: W('Probieren wir'),
  z1: W('Die erste Zeile liefert'),
  z2: W('Die zweite Zeile liefert'),
  ax34: W('A mal X ist hier'),
  soll: W('Herauskommen soll aber'),
  // S3 Spaltenbild
  spalten: W('Jetzt sortieren wir'),
  sp1: W('X eins steht immer'),
  sp2: W('X zwei steht immer'),
  komb: W('A mal X ist also'),
  linkomb: W('Das ist eine Linearkombination'),
  anhaengen: W('hängen wir jede Spalte'),
  spitze: W('Die Spitze liegt bei'),
  derselbe: W('Das ist derselbe Vektor'),
  // S4 Suche
  gesucht: W('Gesucht sind also'),
  zweimal: W('Zweimal die erste Spalte'),
  stimmt: W('Der erste Eintrag stimmt'),
  links21: W('und links liegt der Punkt'),
  weiter: W('Wir verändern die Gewichte'),
  treffer: W('Das passiert bei'),
  trefferEnd: WE('sechs und eins Komma acht'),
  // S5 Aha
  links: W('Und links?'),
  schnittP: W('ist genau der Schnittpunkt'),
  dieselben: W('Dieselben zwei Zahlen'),
  zeilenbild: W('Im Zeilenbild sind sie'),
  spaltenbild: W('Im Spaltenbild sagen sie'),
  // S6 Lösbarkeit
  frage: W('Das Spaltenbild beantwortet'),
  bauen: W('Genau dann, wenn man B'),
  spann: W('wenn B also im Spann'),
  richtungen: W('Unsere beiden Spalten zeigen'),
  ganze: W('Ihr Spann ist die ganze Ebene'),
  dieselbeR: W('Zeigen beide Spalten in dieselbe'),
  kap7: W('Diesen Fall sehen wir'),
  // S7 Zwei Lesarten
  zwei: W('Eine Matrixgleichung kann man'),
  zeilenweise: W('Zeilenweise ist sie'),
  spaltenweise: W('Spaltenweise ist sie'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
