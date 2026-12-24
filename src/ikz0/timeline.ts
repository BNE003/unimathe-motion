// Zeitplan des Intros „Komplexe Zahlen“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [["That's why minus times minus is plus.", 1.2]], 'KZ-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  dreht: W('Times minus one gives'),
  zwei: W('Two lands on'),
  zweimal: W('Two half turns'),
  darum: W("That's why minus times minus"),
  gibt: W('Is there a number'),
  nicht: W('Not on the number line'),
  aber: W('But everyone knows'),
  viertel: W('the quarter turn'),
  fuehrt: W('It leads out of the line'),
  heisst: W('The number that belongs'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Why times I is'),
  p3: W('How to take a multiplication'),
  p4: W('Why multiplying means'),
  p5: W('Where the roots of one'),
  p6: W('And why every polynomial'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
