// Zeitplan von VR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ivr1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Denkpausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['Spitze des Summenpfeils.', 1.4],
    ['bei den Pfeilen.', 1.4],
    ['von Eff plus G.', 1.6],
  ],
  'VR-V1',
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
  addiert: W('Im letzten Schritt'),
  v1: W('V eins mit den Einträgen'),
  v2: W('und V zwei mit den Einträgen'),
  zusammen: W('Zusammen ergeben sie'),
  diesmal: W('diesmal ohne Pfeile'),
  // S2
  festgelegt: W('Ein Pfeil in der Ebene'),
  rechts: W('wie weit er nach rechts'),
  oben: W('wie weit nach oben'),
  balken: W('Diese beiden Zahlen stellen wir'),
  bei1: W('Bei V eins ist der erste'),
  bei2: W('Bei V zwei ist es umgekehrt'),
  // S3
  addieren: W('Jetzt addieren wir'),
  links: W('Links hängen wir'),
  setzen: W('Rechts setzen wir'),
  erste: W('An der ersten Stelle'),
  zweite: W('an der zweiten eins plus zwei'),
  drei: W('Beide Male drei'),
  strecken: W('Beim Strecken mit zwei'),
  vierzwei: W('vier und zwei'),
  zweimal: W('Das ist zwei mal'),
  // S4
  raum: W('Im Raum hat ein Pfeil'),
  r213: W('zwei, eins, drei'),
  dreiBalken: W('Das sind drei Balken'),
  ab4: W('Ab vier Einträgen'),
  schon: W('die Balken aber schon'),
  rn: W('Ein Vektor im R N'),
  stelle: W('und gerechnet wird Stelle'),
  // S5
  polynom: W('Nun ein Polynom'),
  koeff: W('Seine Koeffizienten sind'),
  genau: W('also genau die Balken'),
  poly2: W('Das Polynom eins plus zwei X'),
  wer: W('Wer die beiden Polynome'),
  erhaelt: W('und erhält drei plus'),
  dieselbe: W('Es ist dieselbe Rechnung'),
  matrix: W('Eine Zwei-mal-zwei-Matrix'),
  vierB: W('also vier Balken'),
  eintrag: W('Auch Matrizen addiert man'),
  // S6
  funktion: W('Und eine Funktion?'),
  ordnet: W('Die Funktion Eff ordnet'),
  werte: W('Diese Werte stellen wir'),
  n4: W('an vier Stellen'),
  n8: W('an acht'),
  nMehr: W('an immer mehr'),
  graph: W('Aus den Balken wird der Graph'),
  reihe: W('Eine Funktion ist eine Reihe'),
  gAdd: W('Nun addieren wir G'),
  setzt: W('An jeder Stelle setzt sich'),
  viertel: W('Bei X gleich ein Viertel'),
  summe175: W('also eins Komma sieben'),
  entsteht: W('Stelle für Stelle entsteht'),
  // S7
  verschieden: W('Pfeile, Polynome, Matrizen'),
  muster: W('Gerechnet wird aber'),
  regeln: W('überall gelten dieselben Regeln'),
  reihenfolge: W('Die Reihenfolge beim Addieren'),
  ausklammern: W('man darf ausklammern'),
  null: W('und es gibt eine Null'),
  aussehen: W('Auf diese Regeln kommt es an'),
  deshalb: W('Deshalb heißt jedes Element'),
  naechstes: W('Welche Regeln das genau'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
