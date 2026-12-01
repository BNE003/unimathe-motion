// Zeitplan des Intros „Komplexe Zahlen“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['Darum ist minus mal minus plus.', 1.2]], 'KZ-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  dreht: W('Mal minus eins dreht'),
  zwei: W('Die Zwei landet'),
  zweimal: W('Zweimal halb herum'),
  darum: W('Darum ist minus mal minus'),
  gibt: W('Gibt es eine Zahl'),
  nicht: W('Auf der Zahlengeraden nicht'),
  aber: W('Aber eine Drehung'),
  viertel: W('die Vierteldrehung'),
  fuehrt: W('Sie führt aus der Geraden'),
  heisst: W('Die Zahl, die zu ihr gehört'),
  lektion: W('In dieser Lektion siehst'),
  p2: W('Warum mal I eine'),
  p3: W('Wie man eine Multiplikation'),
  p4: W('Warum Multiplizieren Drehen'),
  p5: W('Wo die Wurzeln aus eins'),
  p6: W('Und warum jedes Polynom'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
