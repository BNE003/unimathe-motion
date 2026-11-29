// Zeitplan von MG-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Die Fünf gehört nicht dazu.', 1.4],
    ['nicht fünf.', 1.4],
    ['ohne jedes Element.', 1.4],
  ],
  'MG-V1',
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
  menge: W('Eine Menge ist eine Sammlung'),
  hier: W('Hier ist die Menge A'),
  frage: W('An einer Menge interessiert'),
  gehoert: W('Gehört ein Ding dazu'),
  zwei: W('Die Zwei gehört dazu'),
  schreibt: W('Man schreibt'),
  fuenf: W('Die Fünf gehört nicht'),
  folgt: W('Daraus folgt schon viel'),
  reihe: W('Die Reihenfolge'),
  doppelt: W('Und wenn wir eine Zahl doppelt'),
  eins: W('Die Eins gehört dazu, egal'),
  drei: W('Diese Menge hat also drei'),
  eigenschaft: W('Oft beschreibt man'),
  sieb: W('Stell dir ein Sieb vor'),
  laufen: W('Die natürlichen Zahlen laufen'),
  bleiben: W('und nur die geraden Zahlen'),
  entstehen: W('Man kann auch sagen'),
  quadrat: W('Aus jeder natürlichen Zahl'),
  nichts: W('Und wenn nichts durch'),
  keine: W('Keine reelle Zahl'),
  leer: W('Übrig bleibt die leere Menge'),
  vorsicht: W('Vorsicht bei dieser Menge'),
  enthaelt: W('Sie enthält die leere Menge'),
  etwas: W('Gehört etwas dazu?'),
  genau: W('Ja, genau ein Ding'),
  hat: W('Sie hat also ein Element'),
  gleich: W('Zwei Mengen sind gleich'),
  mehr: W('Mehr steckt nicht dahinter'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
