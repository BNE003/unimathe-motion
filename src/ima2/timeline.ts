// Zeitplan von MA-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['wir nennen sie R mal D.', 1.4],
    ['zwei Abbildungen nacheinander ausführt.', 1.6],
    ['nicht null ist.', 1.4],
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
  dStreckt: W('Die Matrix D streckt'),
  rDreht: W('Die Matrix R dreht'),
  frage: W('Was passiert, wenn wir'),
  // S2
  verfolgen: W('Wir verfolgen die beiden'),
  e1D: W('E eins wird von D'),
  e1R: W('und R dreht diesen Pfeil'),
  e2D: W('E zwei lässt D'),
  e2R: W('und R dreht ihn nach links'),
  gitter: W('Das ganze Gitter macht'),
  // S3
  kap3: W('Aus Kapitel drei wissen'),
  spalten: W('hat also die Spalten'),
  nennen: W('und wir nennen sie R mal D'),
  probe: W('Probe mit dem Punkt'),
  dMacht: W('D macht daraus'),
  rDrehtIhn: W('und R dreht ihn auf'),
  einSchritt: W('R mal D schickt ihn'),
  // S4
  allgemein: W('Für zwei beliebige'),
  spaltenB: W('Die Spalten von B sind'),
  weiter: W('A bildet jede dieser'),
  jede: W('Jede Spalte von A mal B'),
  zeilen: W('Und A mal eine Spalte rechnet'),
  eintrag: W('Deshalb ist jeder Eintrag'),
  untenLinks: W('In R mal D steht unten links'),
  keine: W('Die Regel Zeile mal Spalte ist also keine'),
  folgt: W('Sie folgt daraus'),
  // S5
  rechtsLinks: W('Gelesen wird das Produkt'),
  tauschen: W('Tauschen wir die Reihenfolge'),
  rZuerst: W('dreht R zuerst'),
  dDanach: W('und D streckt danach'),
  breit: W('Aus dem Quadrat wird'),
  anders: W('D mal R ist eine andere'),
  // S6
  nochEtwas: W('Noch etwas, das es bei Zahlen'),
  nDef: W('Die Matrix N schickt'),
  erstes: W('Beim ersten Anwenden'),
  zweites: W('Beim zweiten Mal'),
  null: W('N mal N ist die Nullmatrix'),
  // S7
  also: W('Matrizen multiplizieren heißt also'),
  daraus: W('Daraus folgen die Regel'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
