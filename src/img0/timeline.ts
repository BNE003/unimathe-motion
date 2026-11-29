// Zeitplan von MG-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['alles ist daraus gebaut.', 1.2]], 'MG-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  satz: W('Fast jeder Satz'),
  sammeln: W('Der erste ist das Sammeln'),
  zuordnen: W('Der zweite ist das Zuordnen'),
  mehr: W('Mehr braucht es nicht'),
  vektor: W('Vektorräume, Funktionen'),
  lektion: W('In dieser Lektion siehst du'),
  p2: W('Warum die Teilmengen'),
  p3: W('Wie aus Pfeilen Punkte'),
  p5: W('Und wie Streifen'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
