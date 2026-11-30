// Zeitplan von IN-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['in einem kleinen Wort.', 1.4],
    ['das Wenn des Versprechens.', 1.4],
    ['Das ist das Ziel.', 1.4],
  ],
  'IN-V2',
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
  annahme: W('Im Induktionsschritt nehmen'),
  verdacht: W('Viele finden das'),
  setzen: W('Setzen wir da nicht'),
  nein: W('Nein, und der Unterschied'),
  gauss: W('Nehmen wir die Gaußsche'),
  behauptet: W('Der Schritt behauptet'),
  drei: W('Setzen wir drei ein'),
  wenn3: W('Wenn eins plus zwei plus drei'),
  vier: W('Setzen wir vier ein'),
  platzh: W('Ein Beweis, in dem N'),
  fuerein: W('Die Voraussetzung gilt also'),
  nichtalle: W('Nicht für alle'),
  wenn: W('Sie ist das Wenn'),
  ziel: W('Bevor man rechnet'),
  ersetzt: W('Dazu ersetzt man'),
  aus: W('Aus N mal N plus eins, halbe'),
  ohne: W('Ohne Klammern'),
  quadrat: W('Aus N Quadrat wird'),
  jetzt: W('Jetzt der Schritt'),
  steckt: W('In der alten Treppe'),
  ausS: W('Aus der Summe wird'),
  dazu: W('Dazu kommt N plus eins'),
  klammert: W('Klammert man N plus eins'),
  istziel: W('Das ist das Ziel'),
  wort: W('Damit hat jedes Wort'),
  ia: W('Der Induktionsanfang ist'),
  iv: W('Die Voraussetzung ist der Fuß'),
  ib: W('die Behauptung seine Spitze'),
  is: W('und der Induktionsschritt beweist'),
  bewiesen: W('Bewiesen wird der Pfeil'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
