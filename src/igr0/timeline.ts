// Zeitplan von GR-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['lässt sich rückgängig machen.', 1.2]], 'GR-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  dreieck: W('Ein Dreieck dreht'),
  uhr: W('Ein Uhrzeiger springt'),
  zahl: W('Zu einer Zahl'),
  drei: W('Drei ganz verschiedene'),
  man: W('Man kann sie'),
  nichts: W('es gibt ein Nichtstun'),
  rueck: W('und alles lässt sich'),
  gruppe: W('Diese gemeinsame Struktur'),
  was: W('Was man einmal'),
  lektion: W('In dieser Lektion siehst'),
  p2: W('Warum beim Dreieck'),
  p3: W('Wie weit man'),
  p4: W('Warum die Größe'),
  p5: W('Und welche Abbildungen'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
