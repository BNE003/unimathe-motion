// Zeitplan von MA-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['we call it R times D.', 1.4],
    ['two maps one after the other.', 1.6],
    ['itself is not zero.', 1.4],
  ],
  'MA-V2',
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
  dStreckt: W('The matrix D stretches'),
  rDreht: W('The matrix R rotates'),
  frage: W('What happens if we'),
  // S2
  verfolgen: W('We follow the two'),
  e1D: W('E one is stretched'),
  e1R: W('and R rotates this arrow'),
  e2D: W('E two is left'),
  e2R: W('and R rotates it to the left'),
  gitter: W('The whole grid goes'),
  // S3
  kap3: W('From chapter three we'),
  spalten: W('has the columns'),
  nennen: W('and we call it R times D'),
  probe: W("Let's test it with the point"),
  dMacht: W('D turns it into'),
  rDrehtIhn: W('and R rotates that'),
  einSchritt: W('R times D sends it'),
  // S4
  allgemein: W('For any two'),
  spaltenB: W('The columns of B are'),
  weiter: W('A then maps each'),
  jede: W('So each column of A times B'),
  zeilen: W('And A times a column is'),
  eintrag: W("That's why every entry"),
  untenLinks: W('In R times D, the entry'),
  keine: W('So the rule row times column'),
  folgt: W('It follows from'),
  // S5
  rechtsLinks: W('The product is read'),
  tauschen: W('If we swap the order'),
  rZuerst: W('R rotates first'),
  dDanach: W('and D stretches afterwards'),
  breit: W('The square becomes'),
  anders: W('D times R is a different'),
  // S6
  nochEtwas: W('One more thing'),
  nDef: W('The matrix N sends'),
  erstes: W('The first time we apply'),
  zweites: W('The second time'),
  null: W('N times N is the zero'),
  // S7
  also: W('So multiplying matrices'),
  daraus: W('From this follow'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
