// Zeitplan von KZ-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Dort liegt I.', 1.4],
    ['gegen den Uhrzeigersinn.', 1.4],
    ['also minus I.', 1.4],
  ],
  'KZ-V2',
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
  mal2: W('Mal zwei streckt'),
  minus: W('mal minus eins dreht sie'),
  undI: W('Und mal I?'),
  zweimal: W('Zweimal mal I ist'),
  vierteld: W('Mal I ist darum eine Vierteldrehung'),
  landet: W('Die Eins landet nicht'),
  dort: W('Dort liegt I.'),
  soWird: W('So wird aus der Zahlengeraden'),
  punkt: W('Die Zahl A plus B I ist der Punkt'),
  waag: W('Waagerecht liegen'),
  gauss: W('Diese Ebene heißt'),
  addieren: W('Addieren heißt verschieben'),
  summe: W('Zwei plus I plus eins plus zwei I'),
  haengt: W('Man hängt den zweiten Pfeil'),
  malI: W('Mal I dreht dagegen'),
  aus: W('Aus zwei plus I wird'),
  punkt21: W('Der Punkt zwei, eins landet'),
  jeder: W('Jeder Punkt wandert'),
  dreht: W('Dreht man immer weiter'),
  uhr: W('Die Potenzen von I laufen'),
  hoch: W('Für I hoch zweitausendsechsundzwanzig'),
  rest: W('Der Rest ist zwei'),
  durch: W('Und eins durch I'),
  allg: W('Was macht ein allgemeines Produkt'),
  nimm: W('Nimm zwei plus drei I'),
  ausm: W('Ausmultipliziert ist das'),
  zweite: W('Das Zweite ist seine Vierteldrehung'),
  zusammen: W('Zusammen ergibt das'),
  jedes: W('Jedes Produkt mischt'),
  heraus: W('Heraus kommt der alte Pfeil'),
  wie: W('Wie genau, zeigt'),
  schluss: W('Mal I ist eine Vierteldrehung. Darum'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
