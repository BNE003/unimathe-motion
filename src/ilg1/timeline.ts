// Zeitplan von LG-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die Wahrheitsmenge.', 1.4],
    ['falsch falsch.', 1.4],
    ['den Fall beide ein.', 1.4],
  ],
  'LG-V1',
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
  aussage: W('Eine Aussage ist wahr'),
  satz: W('Ein Satz wie'),
  form: W('Das ist eine Aussageform'),
  setzen: W('Setzen wir die Zahlen'),
  sechs: W('Für sechs Zahlen'),
  erste: W('Die erste Gruppe'),
  zweite: W('Nehmen wir eine zweite'),
  vier: W('Jetzt gibt es vier Felder'),
  beide: W('Sechs und zwölf'),
  nurA: W('Zwei, vier, acht'),
  nurB: W('drei und neun'),
  keine: W('und eins, fünf'),
  zeilen: W('Diese vier Felder sind'),
  ww: W('wahr wahr'),
  wf: W('wahr falsch,'),
  fw: W('falsch wahr'),
  ff: W('falsch falsch'),
  faerben: W('Jetzt wird Logik'),
  nicht: W('Nicht A färbt'),
  und: W('A und B färbt'),
  oder: W('A oder B färbt'),
  mitte: W('Auch die Mitte'),
  sechsB: W('Die Sechs ist durch'),
  schliesst: W('Das mathematische Oder'),
  morgan: W('Mit diesem Bild'),
  nichtund: W('Nicht, A und B'),
  nichtoder: W('Nicht A oder nicht B'),
  gleich: W('Gleiches Bild'),
  drei: W('Bei drei Aussageformen'),
  ecke: W('Jede Zeile ist eine Ecke'),
  wfw: W('Wahr, falsch, wahr'),
  formel: W('Eine Formel färbt'),
  hochn: W('Bei N Aussagen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
