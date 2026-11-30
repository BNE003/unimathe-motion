// Zeitplan von RI-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['dasselbe wie minus eins.', 1.4],
    ['größer ist als nur die Null.', 1.4],
    ['ist ihr Partner.', 1.4],
  ],
  'RI-V2',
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
  auf: W('Auf der Uhr mit sechs Stunden'),
  was: W('Was macht mal zwei'),
  jede: W('Jede Stunde springt'),
  e1: W('Die Eins auf die Zwei'),
  drei: W('die Drei auf die Sechs'),
  vier: W('Die Vier springt'),
  zahl: W('Auf der Zahlengeraden war'),
  band: W('Auf der Uhr bedeutet'),
  fallen: W('Dabei fallen immer'),
  m3: W('Mal drei wickelt'),
  m5: W('Und mal fünf'),
  spiegelt: W('Mal fünf spiegelt'),
  schauen: W('Schauen wir, was'),
  zm3: W('Zwei mal drei ist null'),
  solche: W('Solche Elemente heißen'),
  kern: W('Mal zwei hat einen Kern'),
  folgen: W('Das hat Folgen'),
  zm1: W('Zwei mal eins ist zwei'),
  kuerzen: W('Kürzen würde behaupten'),
  darf: W('Kürzen darf man nur'),
  hier: W('Hier liegt die Differenz'),
  woher: W('Woher kommen die Nullteiler'),
  schritte: W('Drei Schritte der Länge zwei'),
  gilt: W('Das gilt auf jeder Uhr'),
  kehrt: W('Kehrt der Weg einer Zahl'),
  sieben: W('Auf der Uhr mit sieben'),
  jedeM: W('Jede Multiplikation bringt'),
  integ: W('Ein Ring ohne Nullteiler'),
  ganzen: W('Die ganzen Zahlen sind'),
  schluss: W('Ein Nullteiler faltet'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
