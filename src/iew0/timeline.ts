// Zeitplan von EW-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iew0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['versteht die ganze Matrix.', 1.2]], 'EW-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  schickt: W('Eine Matrix schickt'),
  kippen: W('Fast alle kippen'),
  nicht: W('Fast alle, aber nicht alle'),
  pfeile: W('Pfeile auf zwei besonderen'),
  laenger: W('Sie werden nur länger'),
  heissen: W('Diese Richtungen heißen'),
  kennt: W('Wer sie kennt'),
  lektion: W('In dieser Lektion suchst'),
  p1: W('erst mit dem Auge'),
  p2: W('dann mit einer Rechnung'),
  p3: W('Du siehst, warum'),
  p4: W('Und wie man damit'),
  gehen: W('Gehen wir auf die Suche'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
