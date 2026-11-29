// Zeitplan von MG-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Teilmenge jeder Menge.', 1.4],
    ['zwei hoch N Teilmengen.', 1.6],
    ['eine mit allen dreien.', 1.4],
  ],
  'MG-V2',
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
  teil: W('Eine Menge A ist Teilmenge'),
  pruefen: W('Wir prüfen das Element'),
  gut: W('Bei zwei, vier geht'),
  sechs: W('Bei zwei, sechs'),
  genuegt: W('und ein einziges solches'),
  leer: W('Und die leere Menge?'),
  kein: W('Sie hat kein Element'),
  deshalb: W('Deshalb ist sie Teilmenge'),
  wieviele: W('Wie viele Teilmengen hat'),
  schalter: W('Stell dir für jedes Element'),
  stellung: W('Jede Stellung der drei'),
  aus: W('Alle aus, das ist'),
  einsdrei: W('Eins und drei an'),
  raum: W('Jetzt machen wir aus jedem'),
  rechts: W('Eins nach rechts'),
  hinten: W('zwei nach hinten'),
  oben: W('drei nach oben'),
  ecke: W('Jede Teilmenge wird zur Ecke'),
  acht: W('Es gibt zwei mal zwei'),
  hochn: W('Bei N Elementen'),
  kante: W('Jede Kante des Würfels'),
  drehen: W('Drehen wir den Würfel'),
  ordnen: W('Dann ordnen sich die Ecken'),
  weg: W('Führt ein Weg nur nach oben'),
  potenz: W('Die Menge aller Teilmengen'),
  vergleich: W('Und manche ihrer Elemente'),
  hoehe: W('Die Menge eins und die Menge zwei'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
