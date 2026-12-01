// Zeitplan von GW-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['im Bogenmaß.', 1.4],
    ['gegen ein halb.', 1.4],
    ['nur das Ende.', 1.4],
  ],
  'GW-V5',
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
  rechner: W('Ein Taschenrechner'),
  null01: W('Bei null Komma null eins'),
  sieht: W('Es sieht nach'),
  kreis: W('Am Einheitskreis'),
  drei: W('Drei Flächen'),
  dreieck: W('das Dreieck unter'),
  sektor: W('der Kreissektor'),
  gross: W('und das große Dreieck'),
  teilt: W('Teilt man durch'),
  wenn: W('Wenn x gegen null'),
  klemmt: W('Sinus x durch x ist eingeklemmt'),
  gilt: W('Das gilt nur'),
  grad: W('Misst du'),
  deshalb: W('Deshalb rechnet'),
  bedeutet: W('Was bedeutet'),
  vergr: W('Vergrößere'),
  weiter: W('Je weiter'),
  klein: W('Für kleine x'),
  kos: W('Der Kosinus sieht'),
  schmiegt: W('Genauer schmiegt'),
  daraus: W('Daraus folgt'),
  weit: W('Und ganz weit'),
  zehn: W('Bei x gleich zehn'),
  ueberholt: W('Trotzdem überholt'),
  quot: W('x hoch zehn durch'),
  log: W('Genauso verliert'),
  frueh: W('Wer früh führt'),
  schluss: W('Nahe null vergleicht'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
