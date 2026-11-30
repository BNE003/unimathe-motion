// Zeitplan von GR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['heißt Homomorphismus.', 1.4],
    ['kommen hier wieder.', 1.4],
    ['die drei Drehungen.', 1.4],
  ],
  'GR-V5',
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
  wick: W('Wickeln wir'),
  jede: W('Jede Windung hat'),
  vonoben: W('Von oben gesehen'),
  vierzehn: W('Vierzehn und sechsundzwanzig'),
  minus3: W('minus drei fällt'),
  diese: W('Diese Abbildung rechnet'),
  neun: W('Neun plus fünf ist vierzehn'),
  bildet: W('Bildet man zuerst ab'),
  auf: W('und auf der Uhr ist'),
  erst: W('Erst rechnen und dann'),
  so: W('So eine Abbildung heißt'),
  was: W('Was geht dabei verloren'),
  schauen: W('Schauen wir, was'),
  saeule: W('Diese Säule ist der Kern'),
  saeule2: W('Die Säule über der Zwei'),
  neben: W('Die Nebenklassen aus dem'),
  zweiZ: W('Zwei Zahlen fallen'),
  diff: W('Vierzehn minus zwei'),
  darum: W('Darum ist ein Homomorphismus'),
  man: W('Man muss nur ein'),
  zweitB: W('Ein zweites Beispiel'),
  jedeS: W('Jede Symmetrie bekommt'),
  plus: W('plus eins, wenn'),
  minus: W('minus eins, wenn'),
  regel: W('Die Seitenregel ist dann'),
  mm: W('Minus mal minus'),
  kern2: W('Der Kern sind die drei'),
  ist: W('Ist ein Homomorphismus sogar'),
  dann: W('Dann sind die beiden'),
  tafel: W('Die Tafel der Uhr'),
  schluss: W('Ein Homomorphismus nimmt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
