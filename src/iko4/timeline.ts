// Zeitplan von KO-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['aus Wurzel zwei wird zwei.', 1.4],
    ['bilden einen Körper.', 1.4],
    ['Das ist kein Körper.', 1.4],
  ],
  'KO-V4',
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
  gl: W('Die Gleichung X Quadrat gleich zwei'),
  logik: W('Das hast du in der Lektion Logik'),
  tun: W('Was tun?'),
  erfindet: W('Man erfindet eine Lösung dazu'),
  nenne: W('Nenne sie Wurzel zwei'),
  mit: W('Mit der neuen Zahl entstehen'),
  ebene: W('Man kann sie als Punkte'),
  addiert: W('Addiert wird in jeder Richtung'),
  beim: W('Beim Multiplizieren rechnet'),
  quadrat: W('Das Quadrat von eins plus'),
  bewegung: W('Mal Wurzel zwei ist eine Bewegung'),
  teilen: W('Spannend wird das Teilen'),
  was: W('Was ist eins geteilt'),
  mult: W('Multipliziere mit eins minus'),
  ergibt: W('Das ergibt eins minus zwei'),
  versch: W('Die Wurzel ist verschwunden'),
  also: W('Also ist eins geteilt'),
  probe: W('Zur Probe'),
  allg: W('Allgemein ergibt'),
  koennte: W('Könnte sie null sein'),
  nur: W('Nur, wenn A durch B'),
  genau: W('Aber genau das geht'),
  weil: W('Weil die Gleichung keine Lösung hatte'),
  bilden: W('Die neuen Zahlen bilden'),
  rezept: W('Dasselbe Rezept macht'),
  erfindetI: W('also erfindet man I'),
  naechste: W('Darum geht es in der nächsten'),
  vorsicht: W('Aber Vorsicht'),
  f5: W('Auf der Uhr mit fünf Stunden ist zwei mal zwei'),
  schon: W('hat also schon eine Lösung'),
  trotzdem: W('Erfindet man trotzdem'),
  zwei: W('Zwei Faktoren ungleich null'),
  kein: W('Das ist kein Körper'),
  drei: W('Auf der Uhr mit drei Stunden'),
  schluss: W('Hat eine Gleichung keine Lösung, erfindet'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
