// Zeitplan von IN-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['mit dem nächsten verbindet.', 1.2]], 'IN-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  eins: W('Eins ist eins'),
  s2: W('Eins plus drei ist'),
  s3: W('Eins plus drei plus fünf'),
  immer: W('Immer kommt eine'),
  aber: W('Aber gilt das'),
  unendlich: W('Unendlich viele Fälle'),
  ind: W('Die vollständige Induktion'),
  anfang: W('einem Anfang'),
  schritt: W('und einem Schritt'),
  lektion: W('In dieser Lektion siehst'),
  p2: W('Warum die Voraussetzung'),
  p3: W('Wie man in jedem'),
  p4: W('Wie man Ungleichungen'),
  p5: W('Und wo die Kette'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
