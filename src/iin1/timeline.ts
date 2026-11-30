// Zeitplan von IN-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['dann doch keine Primzahl.', 1.4],
    ['trotzdem bewegt sich nichts.', 1.4],
    ['und die Kette reißt.', 1.4],
  ],
  'IN-V1',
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
  eins: W('Eins. Eins plus drei'),
  s2: W('plus drei, vier'),
  s3: W('Plus fünf'),
  s4: W('Plus sieben'),
  s5: W('Plus neun'),
  summe: W('Die Summe der ersten'),
  jedenfalls: W('Jedenfalls bei diesen'),
  doch: W('Doch Beispiele'),
  euler: W('Erinnere dich an Euler'),
  kette: W('Schreiben wir die Aussagen'),
  zwischen: W('Zwischen je zwei Nachbarn'),
  verlangt: W('Die Induktion verlangt'),
  anfang: W('Den Anfang:'),
  schritt: W('Und den Schritt:'),
  dann: W('Dann macht die erste'),
  versprechen: W('Ein Pfeil ist ein Versprechen'),
  sagtnicht: W('Er sagt nicht'),
  fallsja: W('Er sagt nur'),
  deshalb: W('Deshalb braucht man den Anfang'),
  nimm: W('Nimm die Aussage'),
  jeder: W('Jeder Pfeil gilt, denn'),
  keine: W('Aber keine einzige Karte'),
  ff: W('Falsch impliziert falsch'),
  ebenso: W('Ebenso braucht man jeden'),
  bei39: W('Bei Euler halten'),
  gebrochen: W('Aber der Pfeil von'),
  einziger: W('Ein einziger fehlender'),
  warum: W('Warum fallen mit Anfang'),
  angen: W('Angenommen, eine Karte'),
  kleinste: W('Dann gibt es eine kleinste'),
  erste: W('Die erste ist es nicht'),
  vorg: W('Also hat sie einen Vorgänger'),
  pfeilvom: W('Der Pfeil vom Vorgänger'),
  aber: W('Aber jeder Pfeil gilt.'),
  wid: W('Ein Widerspruch'),
  keinef: W('Es gibt keine falsche'),
  schluss: W('Anfang und jeder Pfeil, dann'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
