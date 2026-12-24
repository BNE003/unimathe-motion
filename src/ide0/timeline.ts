// Zeitplan von DE-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['there is no way back.', 1.2]], 'DE-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zahl: W('Every square matrix'),
  faktor: W('It tells you by which'),
  vorz: W('Its sign tells you'),
  null: W('And if it is zero'),
  lektion: W("In this lesson, you'll see"),
  p1: W('why the determinant is an area factor'),
  p2: W('Which three rules'),
  p3: W('How to calculate it'),
  p4: W('And why area factors'),
  fangen: W("Let's start with two columns"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
