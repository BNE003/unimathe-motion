// Zeitplan von GW-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['hält er sich zu.', 1.4],
    ['das Wort jedes.', 1.4],
    ['widerlegen alles.', 1.4],
  ],
  'GW-V1',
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
  nimm: W('Nimm die Funktion'),
  beiEins: W('Bei x gleich eins'),
  setz: W('Setz Zahlen'),
  rechts: W('Von rechts'),
  beide: W('Von beiden Seiten'),
  graph: W('Der Graph ist'),
  stopfen: W('Jetzt stopfen'),
  drei: W('Drei Funktionen'),
  ihr: W('Ihr Grenzwert'),
  denn: W('Denn der Grenzwert'),
  zu: W('Was genau bei eins'),
  naehe: W('Was heißt in der Nähe'),
  lauf: W('Lauf auf'),
  wenn: W('Wenn die Funktionswerte'),
  jedes: W('Entscheidend'),
  warum: W('Warum, zeigt'),
  rechner: W('Ein Taschenrechner'),
  scheint: W('Der Grenzwert bei null scheint'),
  stellen: W('Aber nimm die Stellen'),
  auch: W('Auch sie laufen'),
  schwingt: W('Der Graph schwingt'),
  zweiWege: W('Zwei Wege zur Null'),
  paar: W('Ein paar Werte'),
  schluss: W('Der Grenzwert bei a beschreibt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
