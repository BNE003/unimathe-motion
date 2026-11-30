// Zeitplan von IN-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die binomische Formel.', 1.4],
    ['ist genau dasselbe.', 1.4],
    ['plus sechs.', 1.4, 1],
  ],
  'IN-V3',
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
  frage: W('Jeder Induktionsschritt beginnt'),
  findest: W('Findest du ihn'),
  rest: W('Übrig bleibt ein Rest'),
  ungerade: W('Erstes Beispiel'),
  steckt: W('Im Quadrat aus fünf'),
  nachV: W('Nach Voraussetzung sind das'),
  winkel: W('Der Rest ist ein Winkel'),
  binom: W('Und N Quadrat plus zwei N plus eins ist'),
  pyr: W('Die Summe der Quadratzahlen'),
  oben: W('Oben ein Würfel'),
  l2: W('darunter vier'),
  l3: W('dann neun'),
  l4: W('dann sechzehn'),
  dreissig: W('zusammen dreißig'),
  formel: W('Die Formel N mal'),
  auch30: W('auch dreißig'),
  naechste: W('Für die nächste Pyramide'),
  schicht: W('fünf mal fünf', 1),
  alte: W('Die alte Pyramide ist'),
  rechnung: W('In der Rechnung klammern'),
  uebrig: W('Übrig bleibt zwei N'),
  statt: W('Statt das mühsam'),
  dasselbe: W('ist genau dasselbe'),
  teil: W('Bei Teilbarkeit'),
  beh: W('Behauptung: Sieben hoch'),
  reihen: W('Sieben zum Quadrat sind'),
  jede: W('Jede Reihe ohne'),
  spalte: W('Übrig ist die letzte Spalte'),
  weg: W('Einen nehmen wir weg'),
  sechs: W('Es bleiben sechs'),
  allg: W('Allgemein ist sieben'),
  rezept: W('Drei Beispiele, ein Rezept'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
