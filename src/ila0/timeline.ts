// Zeitplan von LA-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['Der Rest folgt von selbst.', 1.2]], 'LA-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  schickt: W('Eine Abbildung schickt'),
  meisten: W('Die meisten verbiegen'),
  linear: W('Lineare Abbildungen sind anders'),
  gitter: W('Gitterlinien bleiben gerade'),
  zwei: W('Darum genügt es'),
  rest: W('Der Rest folgt'),
  lektion: W('In dieser Lektion siehst du'),
  p1: W('woran man lineare'),
  p2: W('Warum zwei Pfeile'),
  p3: W('Was bei einer Abbildung verschwindet'),
  p4: W('Und warum dieselbe'),
  fangen: W('Fangen wir mit der Definition'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
