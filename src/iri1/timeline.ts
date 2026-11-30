// Zeitplan von RI-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Homomorphismus der Addition.', 1.4],
    ['nichts verändert.', 0.8],
    ['wäre kaputt.', 1.4],
  ],
  'RI-V1',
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
  auf: W('Auf der Zahlengeraden haben'),
  plus3: W('Plus drei verschiebt'),
  mal2: W('Mal zwei dagegen'),
  jede: W('Jede Zahl wandert'),
  eins: W('Die Eins landet'),
  null: W('und die Null bleibt'),
  was: W('Was verbindet die beiden'),
  lege: W('Lege die Pfeile'),
  fuenf: W('Sie enden bei fünf'),
  strecke: W('Jetzt strecke alles'),
  aus: W('Aus den Pfeilen werden'),
  erst: W('Erst addieren und dann'),
  distr: W('Genau das sagt'),
  homo: W('Mal A ist ein Homomorphismus'),
  folgt: W('Und daraus folgt'),
  npn: W('Null plus null ist null'),
  nach: W('Nach dem Strecken heißt'),
  laenge0: W('Das schafft nur'),
  zweitens: W('Zweitens heben sich'),
  amb: W('A mal minus B ist'),
  m1: W('Jetzt mal minus eins'),
  muss: W('Diese Bewegung muss'),
  weil: W('Weil jede ganze Zahl'),
  spiegel: W('Das ist das Spiegeln'),
  landet: W('Und die minus eins landet'),
  mmp: W('Minus mal minus ist plus, weil'),
  m2: W('Mal minus zwei heißt'),
  m3: W('Minus drei wird auf'),
  waere: W('Was wäre, wenn'),
  fielen: W('Dann fielen eins'),
  epm: W('Eins plus minus eins ist null'),
  einzeln: W('Rechnet man aber einzeln'),
  kaputt: W('Das Distributivgesetz wäre kaputt'),
  nichts: W('Nichts davon hängt'),
  benutzt: W('Benutzt haben wir'),
  deshalb: W('Deshalb gelten null'),
  schluss: W('Das Distributivgesetz macht jede'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
