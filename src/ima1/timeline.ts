// Zeitplan von MA-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur drei Denkpausen: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['one point six and one point eight.', 1.6],
    ['solve both pictures.', 1.4],
    ['we can reach every B.', 1.4],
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
  sys: W('Here is our'),
  geraden: W('lie on a line'),
  lineI: W('The first equation gives'),
  lineII: W('the second one gives'),
  loesung: W('A solution must'),
  schnitt: W('It is their point'),
  // S2 Probieren
  probier: W("Let's try a point"),
  z1: W('The first row gives'),
  z2: W('The second row gives'),
  ax34: W('Here, A times X'),
  soll: W('But we want to get'),
  // S3 Spaltenbild
  spalten: W('Now we sort'),
  sp1: W('X one always comes'),
  sp2: W('X two always comes'),
  komb: W('So A times X is X one'),
  linkomb: W('That is a linear combination'),
  anhaengen: W('we attach each column'),
  spitze: W('The tip is at three'),
  derselbe: W('That is the same vector'),
  // S4 Suche
  gesucht: W('So we are looking for'),
  zweimal: W('Two times the first column'),
  stimmt: W('The first entry is already'),
  links21: W('and on the left, the point'),
  weiter: W('We keep changing'),
  treffer: W('That happens at'),
  trefferEnd: WE('six and one point eight'),
  // S5 Aha
  links: W('And on the left?'),
  schnittP: W('is exactly the intersection'),
  dieselben: W('The same two numbers'),
  zeilenbild: W('In the row picture'),
  spaltenbild: W('In the column picture'),
  // S6 Lösbarkeit
  frage: W('The column picture immediately'),
  bauen: W('Exactly when B can'),
  spann: W('when B lies in the span'),
  richtungen: W('Our two columns point'),
  ganze: W('Their span is the whole'),
  dieselbeR: W('If both columns point'),
  kap7: W("We'll look at that case"),
  // S7 Zwei Lesarten
  zwei: W('So a matrix equation'),
  zeilenweise: W('Row by row, it is'),
  spaltenweise: W('Column by column, it is'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
