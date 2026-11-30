// Zeitplan von KO-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Mal drei mischt nur.', 1.4],
    ['kleine Satz von Fermat.', 1.4],
    ['in der Lektion Gruppen.', 1.4],
  ],
  'KO-V2',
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
  auf: W('Auf der Uhr mit sieben Stunden liegen'),
  multi: W('Multipliziere jede mit drei'),
  aus1: W('Aus eins wird drei'),
  amende: W('Am Ende liegen dieselben'),
  kennst: W('Das kennst du aus dem letzten'),
  mischt: W('Mal drei mischt nur'),
  daraus: W('Daraus folgt etwas'),
  alle: W('Multipliziere alle sechs Karten'),
  prod: W('Das Produkt ist siebenhundertzwanzig'),
  gemischt: W('Die gemischten Karten sind dieselben'),
  aber: W('Aber jede gemischte Karte'),
  zusammen: W('Zusammen sind das sechs'),
  d6m6: W('Drei hoch sechs mal sechs ist sechs'),
  teilen: W('Im Körper darf man durch sechs'),
  tats: W('Tatsächlich ist drei hoch sechs'),
  klappt: W('Das klappt mit jeder Zahl'),
  apm1: W('A hoch P minus eins ist eins'),
  fermat: W('Das ist der kleine Satz'),
  liefert: W('Er liefert sofort'),
  amal: W('A mal A hoch P minus zwei'),
  inv3: W('Das Inverse von drei ist'),
  d243: W('Das sind zweihundertdreiundvierzig'),
  wirklich: W('Und wirklich'),
  ablaufen: W('Man kann die Potenzen auch'),
  mal3: W('Mal drei, immer wieder'),
  nach6: W('Nach sechs Schritten'),
  mal2: W('Mal zwei ist schneller'),
  mal6: W('Mal sechs braucht nur'),
  laengen: W('Die Weglängen sechs'),
  test: W('Fermat taugt auch'),
  f15: W('Ist fünfzehn eine Primzahl'),
  uhr15: W('Auf der Uhr mit fünfzehn'),
  keine: W('Also ist fünfzehn keine'),
  computer: W('Computer prüfen so'),
  schluss: W('Mal A mischt die Zahlen nur'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
